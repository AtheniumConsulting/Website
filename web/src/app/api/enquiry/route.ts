import { validateEnquiry } from "@/lib/enquiry";
import { deliverEnquiry, DeliveryNotConfigured } from "@/lib/enquiry-delivery";

// Receives the enquiry form. Tracker task T128, GitHub issue 42.
// Spam protection: a hidden field that people never fill in, and a minimum time on the form.
const MIN_FILL_MS = 3000;

const json = (body: unknown, status: number) => Response.json(body, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The request could not be read." }, 400);
  }

  // A bot filled the hidden field or sent the form too fast. Answer as if it worked, and send nothing.
  const started = Number(body.startedAt);
  if (body.website || !Number.isFinite(started) || Date.now() - started < MIN_FILL_MS) {
    return json({ ok: true }, 200);
  }

  const result = validateEnquiry(body);
  if (!result.ok) return json({ errors: result.errors }, 400);

  try {
    await deliverEnquiry(result.data);
  } catch (err) {
    // Log the cause without the visitor's details.
    console.error(
      err instanceof DeliveryNotConfigured
        ? "Enquiry delivery is not configured. See src/lib/enquiry-delivery.ts."
        : `Enquiry delivery failed: ${err instanceof Error ? err.message : "unknown error"}`,
    );
    return json({ error: "Your message could not be sent. Please try again or email us." }, 503);
  }
  return json({ ok: true }, 200);
}
