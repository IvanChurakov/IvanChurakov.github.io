export const en = {
  meta: {
    title: 'Ivan Churakov, Senior Power Platform and Dynamics 365 Developer',
    description: 'I build and extend Dynamics 365 and Power Platform solutions, backed by C# and Azure.',
  },
  switcher: { label: 'Language', other: 'Українська' },
  nav: { label: 'Sections', experience: 'Experience', skills: 'Skills', pcf: 'PCF demo', ai: 'AI workflow', contact: 'Contact me' },
  facts: { years: { value: '4+ years', label: 'in commercial development, since 2022' }, certs: { value: '3 certifications', label: 'Microsoft Certified, plus Copilot Studio Applied Skills' }, english: { value: 'English', label: 'professional working proficiency' } },
  hero: {
    name: 'Ivan Churakov',
    role: 'Senior Power Platform and Dynamics 365 Developer',
    summary: 'I build and extend Dynamics 365 and Power Platform solutions: plugins, integrations, apps and automation, backed by C# and Azure.',
    contact: 'Contact me',
    linkedin: 'LinkedIn profile',
    location: 'Kyiv, remote across the EU and Ukraine',
  },
  path: {
    label: 'Career so far',
    junior: 'Junior Software Engineer',
    juniorMeta: 'EPAM Systems, 2022',
    engineer: 'Software Engineer',
    engineerMeta: 'EPAM Systems, 2023',
    senior: 'Senior Software Engineer',
    seniorMeta: 'NDA, since June 2026',
  },

  pcf: {
    title: 'Custom controls (PCF)',
    intro: 'I build PCF controls with React, TypeScript and Fluent UI: a custom Kanban board most recently, and field controls that improve how standard form fields look and work.',
    note: 'A demo made for this site with invented data. It is not client work.',
    board: {
      hint: 'Drag a card by its handle, or focus the handle and use the arrow keys.',
      move: 'Move',
      columns: { new: 'New', active: 'In progress', done: 'Done' },
      cards: { form: 'Redesign the lead form', import: 'Import sample contacts', plugin: 'Write a validation plugin', flow: 'Set up an approval flow' },
    },
    field: { title: 'A form field, before and after', before: 'Standard field', after: 'With a PCF control', label: 'Probability' },
  },
  experience: {
    title: 'Experience',
    jobs: {
      senior: {
        role: 'Senior Software Engineer', company: 'NDA', period: 'June 2026 to present', context: 'International client in tourism',
        stack: 'Dynamics 365, Dataverse, C#, Azure Functions, Blob Storage, CI/CD',
        points: {
          a: { lead: 'Migrated legacy PHP to C#', text: 'with better performance and maintainability' },
          b: { lead: 'Designed and built Custom APIs', text: 'for secure third-party data exchange' },
          c: { lead: 'Own Dynamics 365 plugins and integrations', text: 'from design to production' },
          d: { lead: 'Automated HTML newsletters', text: 'with Azure Functions, and handle CRM lead attachments in Blob Storage' },
          e: { lead: 'Technical point of contact', text: 'for delivery managers, product owners and analysts' },
          f: { lead: 'Set up CI/CD pipelines', text: 'for continuous delivery' },
        },
      },
      engineer: {
        role: 'Software Engineer', company: 'EPAM Systems', period: 'June 2023 to June 2026', context: 'Projects in several industries',
        stack: 'Power Platform, Canvas apps, Power Automate, SharePoint, Power Pages',
        points: {
          a: { lead: 'Data migration and automation', text: 'for a retail and automotive business, with end-to-end system integration' },
          b: { lead: 'Canvas apps and Power Automate', text: 'for pharma, with Power Platform Pipelines and SharePoint' },
          c: { lead: 'Dataverse testing tool', text: 'with an automated test suite, as internal R&D' },
          d: { lead: 'Power Pages customization', text: 'for commercial vehicles, JavaScript and jQuery, a few months' },
        },
      },
      junior: {
        role: 'Junior Software Engineer', company: 'EPAM Systems', period: 'July 2022 to June 2023', context: 'Biotech and internal projects',
        stack: 'Dynamics 365 CE, plugins, NUnit, Power Apps, Kafka, Ubuntu',
        points: {
          a: { lead: 'Dynamics 365 CE integration', text: 'for orders from a new source, during a move to cloud CRM' },
          b: { lead: 'Plugins and workflows', text: 'with unit tests (NUnit, TDD)' },
          c: { lead: 'Internal Power Platform app', text: 'with Power Automate and SharePoint' },
          d: { lead: 'Kafka-reading application', text: 'deployed and configured on Ubuntu in the cloud' },
        },
      },
    },
  },
  ai: {
    title: 'How I work with AI',
    intro: 'I use Claude Code daily and have turned my workflow into commands.',
    steps: {
      investigate: { command: '/investigate-task', name: 'Investigate', text: 'Understand the task and find the cause before changing code.' },
      implement: { command: '/implement-task', name: 'Implement', text: 'Write the change following my own development and git rules.' },
      release: { command: '/release', name: 'Release', text: 'Take the finished change to release.' },
    },
    extra: 'I also wrote my own skills for working with test data, and I have built agents in Microsoft Copilot Studio.',
  },
  skills: {
    title: 'Skills and certifications',
    groups: {
      platform: { name: 'Dynamics 365 and Power Platform', items: 'Dynamics 365 CE, Dataverse, plugins, Canvas and model-driven apps, Power Automate, PCF, Copilot Studio, Power Platform Pipelines' },
      code: { name: 'Code', items: 'C#, .NET, TypeScript, React, Fluent UI, Custom APIs, REST' },
      azure: { name: 'Azure and delivery', items: 'Functions, Blob Storage, Logic Apps, Azure DevOps, Git, CI/CD, NUnit, xUnit, TDD' },
      also: { name: 'Also worked with', items: 'Power Pages, Azure Service Bus, Kafka, Jenkins (as a user)' },
    },
    certificates: 'Certifications',
  },
  contact: {
    title: 'Contact',
    text: 'If you are hiring for Dynamics 365 or Power Platform work, write to me.',
    education: 'Master’s degree in Cybersecurity, Odessa Polytechnic National University',
    languages: 'English (professional working proficiency), Ukrainian (native)',
  },
};

export type Dict = typeof en;
