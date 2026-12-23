import { defineConfig, type Template } from 'tinacms'

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || 'master'

// Components a post can use without importing them (see components/MDXComponents.js).
// Each one needs a template here, or TinaCMS can't open the post.
// Tina needs at least one field per template; this one is never shown or saved.
const noFields: Template['fields'] = [
  { name: 'note', label: 'Note', type: 'string', ui: { component: 'hidden' } },
]

const bodyTemplates: Template[] = [
  {
    name: 'CloudinaryCarousel',
    label: 'Cloudinary Carousel',
    fields: [
      {
        name: 'images',
        label: 'Images',
        type: 'object',
        list: true,
        ui: { itemProps: (item) => ({ label: item?.src }) },
        fields: [
          { name: 'src', label: 'Cloudinary image', type: 'string', required: true },
          { name: 'alt', label: 'Alt text', type: 'string' },
        ],
      },
      { name: 'maxInlineVh', label: 'Max height in the post (% of screen)', type: 'number' },
      { name: 'maxModalVh', label: 'Max height when enlarged (% of screen)', type: 'number' },
    ],
  },
  {
    name: 'TOCInline',
    label: 'Table of Contents',
    fields: [
      { name: 'asDisclosure', label: 'Collapsible', type: 'boolean' },
      { name: 'exclude', label: 'Exclude', type: 'string' },
    ],
  },
  { name: 'TenKSteps', label: '10k steps link (2025 steps graph)', inline: true, fields: noFields },
  { name: 'PomodoroChartApril', label: 'Pomodoro chart: April 2020', fields: noFields },
  { name: 'PomodoroDonutApril', label: 'Pomodoro donut: April 2020', fields: noFields },
  { name: 'PomodoroChartMay', label: 'Pomodoro chart: May 2020', fields: noFields },
  { name: 'PomodoroDonutMay', label: 'Pomodoro donut: May 2020', fields: noFields },
  { name: 'PomodoroChartJuly', label: 'Pomodoro chart: July 2020', fields: noFields },
  { name: 'PomodoroDonutJuly', label: 'Pomodoro donut: July 2020', fields: noFields },
  { name: 'PomodoroChartAug', label: 'Pomodoro chart: August 2020', fields: noFields },
  { name: 'PomodoroDonutAug', label: 'Pomodoro donut: August 2020', fields: noFields },
  { name: 'PomodoroChartSept', label: 'Pomodoro chart: September 2020', fields: noFields },
  { name: 'PomodoroDonutSept', label: 'Pomodoro donut: September 2020', fields: noFields },
  { name: 'YearEndSummary2019', label: '2019 year-end chart', fields: noFields },
  { name: 'MayYearSummary', label: 'Pomodoro year summary chart', fields: noFields },
]

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  // Search in the Tina admin. Turns on once TINA_SEARCH_TOKEN is set: a search
  // token from app.tina.io (your project > Tokens > Search token).
  ...(process.env.TINA_SEARCH_TOKEN && {
    search: {
      tina: {
        indexerToken: process.env.TINA_SEARCH_TOKEN,
        stopwordLanguages: ['eng'],
      },
      indexBatchSize: 100,
      maxSearchIndexFieldLength: 100,
    },
  }),

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: 'static',
      publicFolder: 'public',
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: 'blog',
        label: 'Blog Posts',
        path: 'data/blog',
        format: 'md',
        match: {
          include: '*',
        },
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => {
              return `${
                values?.title
                  ?.toLowerCase()
                  .replace(/ /g, '-')
                  .replace(/[^a-z0-9-]/g, '') || 'untitled'
              }`
            },
          },
        },
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'datetime',
            name: 'date',
            label: 'Date',
            required: true,
          },
          {
            type: 'datetime',
            name: 'lastmod',
            label: 'Last Modified',
          },
          {
            type: 'datetime',
            name: 'publishDate',
            label: 'Publish Date',
            description:
              'Schedule post for future publication. Leave empty to publish immediately.',
          },
          {
            type: 'string',
            name: 'tags',
            label: 'Tags',
            list: true,
            options: ['pomodoro', 'life', 'biochemistry', 'productivity', 'code', 'AI', 'year-end'],
          },
          {
            type: 'boolean',
            name: 'draft',
            label: 'Draft',
          },
          {
            type: 'string',
            name: 'summary',
            label: 'Summary',
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'string',
            name: 'description',
            label: 'Description',
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'image',
            name: 'images',
            label: 'Images',
            list: true,
          },
          {
            type: 'string',
            name: 'author',
            label: 'Author',
            required: true,
            ui: {
              defaultValue: 'Kien Dang',
            },
          },
          {
            type: 'string',
            name: 'layout',
            label: 'Layout',
            options: ['PostLayout', 'PostSimple', 'PostBanner'],
          },
          {
            type: 'string',
            name: 'bibliography',
            label: 'Bibliography',
          },
          {
            type: 'string',
            name: 'slug',
            label: 'URL Slug',
            description:
              'Custom URL slug. If empty, the filename is used. E.g. "my-custom-url" → /blog/my-custom-url',
          },
          {
            type: 'string',
            name: 'canonicalUrl',
            label: 'Canonical URL',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
            templates: bodyTemplates,
          },
        ],
      },
      {
        name: 'blogMdx',
        label: 'Blog Posts (MDX)',
        path: 'data/blog',
        format: 'mdx',
        match: {
          include: '*',
        },
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => {
              return `${
                values?.title
                  ?.toLowerCase()
                  .replace(/ /g, '-')
                  .replace(/[^a-z0-9-]/g, '') || 'untitled'
              }`
            },
          },
        },
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'datetime',
            name: 'date',
            label: 'Date',
            required: true,
          },
          {
            type: 'datetime',
            name: 'lastmod',
            label: 'Last Modified',
          },
          {
            type: 'datetime',
            name: 'publishDate',
            label: 'Publish Date',
            description:
              'Schedule post for future publication. Leave empty to publish immediately.',
          },
          {
            type: 'string',
            name: 'tags',
            label: 'Tags',
            list: true,
            options: ['pomodoro', 'life', 'biochemistry', 'productivity', 'code', 'AI', 'year-end'],
          },
          {
            type: 'boolean',
            name: 'draft',
            label: 'Draft',
          },
          {
            type: 'string',
            name: 'summary',
            label: 'Summary',
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'string',
            name: 'description',
            label: 'Description',
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'image',
            name: 'images',
            label: 'Images',
            list: true,
          },
          {
            type: 'string',
            name: 'author',
            label: 'Author',
            required: true,
            ui: {
              defaultValue: 'Kien Dang',
            },
          },
          {
            type: 'string',
            name: 'layout',
            label: 'Layout',
            options: ['PostLayout', 'PostSimple', 'PostBanner'],
          },
          {
            type: 'string',
            name: 'bibliography',
            label: 'Bibliography',
          },
          {
            type: 'string',
            name: 'slug',
            label: 'URL Slug',
            description:
              'Custom URL slug. If empty, the filename is used. E.g. "my-custom-url" → /blog/my-custom-url',
          },
          {
            type: 'string',
            name: 'canonicalUrl',
            label: 'Canonical URL',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
            templates: bodyTemplates,
          },
        ],
      },
      {
        name: 'authors',
        label: 'Authors',
        path: 'data/authors',
        format: 'mdx',
        fields: [
          {
            type: 'string',
            name: 'name',
            label: 'Name',
            isTitle: true,
            required: true,
          },
          {
            type: 'image',
            name: 'avatar',
            label: 'Avatar',
          },
          {
            type: 'string',
            name: 'occupation',
            label: 'Occupation',
          },
          {
            type: 'string',
            name: 'company',
            label: 'Company',
          },
          {
            type: 'string',
            name: 'email',
            label: 'Email',
          },
          {
            type: 'string',
            name: 'twitter',
            label: 'Twitter',
          },
          {
            type: 'string',
            name: 'linkedin',
            label: 'LinkedIn',
          },
          {
            type: 'string',
            name: 'github',
            label: 'GitHub',
          },
          {
            type: 'string',
            name: 'layout',
            label: 'Layout',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
          },
        ],
      },
    ],
  },
})
