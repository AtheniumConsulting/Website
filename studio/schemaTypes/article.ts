import {defineArrayMember, defineField, defineType} from 'sanity'

// Insights article. Fields follow section 6 (article page) and "Fields on every page"
// in ATH_WebsiteContent_PageStructure_v0_1.md. Tracker task T122, GitHub issue 36.
// Only the Insights blog lives in Sanity. Page copy for other pages lives in the page code.

const wordCount = (text?: string) => (text ? text.trim().split(/\s+/).filter(Boolean).length : 0)

const maxWords = (limit: number) => (rule: any) =>
  rule.custom((value?: string) =>
    wordCount(value) <= limit ? true : `Keep this to ${limit} words or fewer. It is ${wordCount(value)} now.`,
  ).warning()

export const articleSection = defineType({
  name: 'articleSection',
  title: 'Section',
  type: 'object',
  fields: [
    defineField({name: 'subheading', title: 'Subheading', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'subheading'}},
})

export const article = defineType({
  name: 'article',
  title: 'Insights article',
  type: 'document',
  groups: [
    {name: 'article', title: 'Article', default: true},
    {name: 'page', title: 'Page fields'},
    {name: 'status', title: 'Approval'},
  ],
  fields: [
    // 1. Header
    defineField({
      name: 'title',
      title: 'Page title',
      description: 'Up to 12 words.',
      type: 'string',
      group: 'article',
      validation: (rule) => [rule.required(), maxWords(12)(rule)],
    }),
    defineField({
      name: 'slug',
      title: 'Web address (slug)',
      description: 'Short, lower case, words joined by hyphens.',
      type: 'slug',
      group: 'article',
      options: {source: 'title', maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'standfirst',
      title: 'Standfirst',
      description: 'Up to 40 words.',
      type: 'text',
      rows: 3,
      group: 'article',
      validation: (rule) => [rule.required(), maxWords(40)(rule)],
    }),
    defineField({name: 'author', title: 'Author', type: 'string', group: 'article', validation: (rule) => rule.required()}),
    defineField({name: 'publishDate', title: 'Publish date', type: 'date', group: 'article', validation: (rule) => rule.required()}),
    defineField({
      name: 'readingTime',
      title: 'Reading time (minutes)',
      type: 'number',
      group: 'article',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'headerImage',
      title: 'Header image',
      type: 'image',
      group: 'article',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', title: 'Alt text', type: 'string', validation: (rule) => rule.required()}),
      ],
    }),
    // 2. Body
    defineField({
      name: 'sections',
      title: 'Body',
      description: 'Each section has a subheading and body. 600 to 1,200 words in total.',
      type: 'array',
      of: [defineArrayMember({type: 'articleSection'})],
      group: 'article',
      validation: (rule) => rule.required().min(1),
    }),
    // 3. Key point
    defineField({
      name: 'keyPoint',
      title: 'Key point (pull quote)',
      description: 'Up to 25 words.',
      type: 'string',
      group: 'article',
      validation: (rule) => maxWords(25)(rule),
    }),
    // 4. Related
    defineField({
      name: 'related',
      title: 'Related service area, product or service',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'article',
      options: {
        list: ['Move to S/4HANA', 'Extend and Innovate', 'Run and Support', 'AOP', 'WSRaaS', 'ePOD'],
      },
    }),
    // 5. Closing call to action
    defineField({
      name: 'ctaLine',
      title: 'Closing call to action: line',
      description: 'Up to 20 words.',
      type: 'string',
      group: 'article',
      validation: (rule) => maxWords(20)(rule),
    }),
    defineField({
      name: 'ctaButton',
      title: 'Closing call to action: button',
      description: 'Take this from the approved list in the Writing Guide.',
      type: 'string',
      group: 'article',
      initialValue: 'Talk to us',
    }),

    // Fields on every page
    defineField({
      name: 'searchTitle',
      title: 'Search title',
      description: '60 characters at most.',
      type: 'string',
      group: 'page',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'searchDescription',
      title: 'Search description',
      description: '155 characters at most.',
      type: 'text',
      rows: 3,
      group: 'page',
      validation: (rule) => rule.required().max(155),
    }),
    defineField({
      name: 'shareImage',
      title: 'Share image',
      description: 'Used when the page is shared on LinkedIn or by link.',
      type: 'image',
      group: 'page',
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({
      name: 'servicePillar',
      title: 'Service area or pillar',
      type: 'string',
      group: 'page',
      options: {list: ['Move to S/4HANA', 'Extend and Innovate', 'Run and Support', 'Products', 'None']},
      initialValue: 'None',
    }),
    defineField({
      name: 'industryTags',
      title: 'Industry tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      group: 'page',
      options: {list: ['Oil and Gas', 'Mining', 'FMCG']},
    }),
    defineField({name: 'pageOwner', title: 'Page owner', description: 'The person responsible for keeping the page accurate.', type: 'string', group: 'page'}),
    defineField({name: 'lastReviewed', title: 'Last reviewed', type: 'date', group: 'page'}),

    // Approval
    defineField({
      name: 'approvalStatus',
      title: 'Approval status',
      type: 'string',
      group: 'status',
      options: {list: ['Draft', 'Ready for review', 'Approved'], layout: 'radio'},
      initialValue: 'Draft',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'permissionStatus',
      title: 'Permission status',
      description: 'Cleared means every client reference and claim is cleared. Otherwise the article names no client.',
      type: 'string',
      group: 'status',
      options: {list: ['Not cleared', 'Cleared', 'Names no client'], layout: 'radio'},
      initialValue: 'Not cleared',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'approvalStatus', media: 'headerImage'},
  },
  orderings: [
    {title: 'Publish date, newest first', name: 'publishDateDesc', by: [{field: 'publishDate', direction: 'desc'}]},
  ],
})
