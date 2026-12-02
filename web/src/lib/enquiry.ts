// Enquiry form rules. Fields follow section 7 of ATH_WebsiteContent_PageStructure_v0_1.md.
// The topics are the approved buttons in the Writing Guide, section 6. Tracker task T128, GitHub issue 42.

export const TOPICS = [
  "Book a Clean Core Assessment",
  "Book an S/4HANA readiness assessment",
  "Talk to us about managed SAP services",
  "Request an AOP briefing",
  "Book a WSRaaS assessment",
  "Request a demo",
  "Talk to us",
] as const;

export type Topic = (typeof TOPICS)[number];

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: Topic;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry | "consent", string>>;

const LIMITS = { name: 100, company: 120, email: 200, phone: 30, message: 4000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[0-9 +()\-]{6,30}$/;

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateEnquiry(
  input: unknown,
): { ok: true; data: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data = {
    name: text(raw.name),
    company: text(raw.company),
    email: text(raw.email),
    phone: text(raw.phone),
    topic: text(raw.topic),
    message: text(raw.message),
  };
  const errors: EnquiryErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = "Use 100 characters or fewer.";

  if (!data.company) errors.company = "Enter your company.";
  else if (data.company.length > LIMITS.company) errors.company = "Use 120 characters or fewer.";

  if (!data.email) errors.email = "Enter your email address.";
  else if (data.email.length > LIMITS.email || !EMAIL.test(data.email))
    errors.email = "Enter a valid email address.";

  if (data.phone && (data.phone.length > LIMITS.phone || !PHONE.test(data.phone)))
    errors.phone = "Enter a valid phone number, or leave it empty.";

  if (!(TOPICS as readonly string[]).includes(data.topic)) errors.topic = "Choose a topic.";

  if (!data.message) errors.message = "Enter your message.";
  else if (data.message.length > LIMITS.message) errors.message = "Use 4000 characters or fewer.";

  if (raw.consent !== true) errors.consent = "Tick the box to confirm you agree to the privacy notice.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: data as Enquiry };
}
