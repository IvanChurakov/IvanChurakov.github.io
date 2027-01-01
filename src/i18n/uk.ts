import type { Dict } from './en.ts';

export const uk: Dict = {
  meta: {
    title: 'Іван Чураков, Senior Power Platform та Dynamics 365 Developer',
    description: 'Створюю та розширюю рішення на Dynamics 365 і Power Platform з опорою на C# та Azure.',
  },
  switcher: { label: 'Мова', other: 'English' },
  nav: { label: 'Розділи', experience: 'Досвід', skills: 'Навички', pcf: 'PCF-демо', ai: 'Робота з AI', contact: 'Написати мені' },
  facts: { years: { value: '4+ роки', label: 'комерційної розробки, з 2022' }, certs: { value: '3 сертифікації', label: 'Microsoft Certified, а також Applied Skills з Copilot Studio' }, english: { value: 'Англійська', label: 'професійний робочий рівень' } },
  hero: {
    name: 'Іван Чураков',
    role: 'Senior Power Platform та Dynamics 365 Developer',
    summary: 'Створюю та розширюю рішення на Dynamics 365 і Power Platform: плагіни, інтеграції, застосунки й автоматизацію з опорою на C# та Azure.',
    contact: 'Написати мені',
    linkedin: 'Профіль у LinkedIn',
    location: 'Київ, віддалено по ЄС та Україні',
  },
  path: {
    label: 'Кар’єрний шлях',
    junior: 'Junior Software Engineer',
    juniorMeta: 'EPAM Systems, 2022',
    engineer: 'Software Engineer',
    engineerMeta: 'EPAM Systems, 2023',
    senior: 'Senior Software Engineer',
    seniorMeta: 'NDA, з червня 2026',
  },

  pcf: {
    title: 'Власні контроли (PCF)',
    intro: 'Створюю PCF-контроли на React, TypeScript та Fluent UI: останнім був власний канбан, а також контроли для полів, що покращують вигляд і роботу стандартних форм.',
    note: 'Демо, зроблене для цього сайту на вигаданих даних. Це не робота для клієнта.',
    board: {
      hint: 'Перетягніть картку за маркер або виберіть маркер і користуйтеся стрілками.',
      move: 'Перемістити',
      columns: { new: 'Нові', active: 'У роботі', done: 'Готово' },
      cards: { form: 'Оновити форму ліда', import: 'Імпортувати тестові контакти', plugin: 'Написати плагін валідації', flow: 'Налаштувати погодження' },
    },
    field: { title: 'Поле форми до і після', before: 'Стандартне поле', after: 'З PCF-контролом', label: 'Ймовірність' },
  },
  experience: {
    title: 'Досвід',
    jobs: {
      senior: {
        role: 'Senior Software Engineer', company: 'NDA', period: 'з червня 2026', context: 'Міжнародний клієнт у сфері туризму',
        stack: 'Dynamics 365, Dataverse, C#, Azure Functions, Blob Storage, CI/CD',
        points: {
          a: { lead: 'Переніс застарілий PHP на C#', text: 'з кращою швидкодією та підтримуваністю' },
          b: { lead: 'Спроєктував і створив Custom API', text: 'для безпечного обміну даними зі сторонніми системами' },
          c: { lead: 'Відповідаю за плагіни та інтеграції Dynamics 365', text: 'від проєктування до продакшену' },
          d: { lead: 'Автоматизував HTML-розсилки', text: 'на Azure Functions і працюю з вкладеннями лідів CRM у Blob Storage' },
          e: { lead: 'Технічний контакт', text: 'для delivery-менеджерів, product owner-ів та аналітиків' },
          f: { lead: 'Налаштував CI/CD-пайплайни', text: 'для безперервної доставки' },
        },
      },
      engineer: {
        role: 'Software Engineer', company: 'EPAM Systems', period: 'червень 2023 – червень 2026', context: 'Проєкти в різних галузях',
        stack: 'Power Platform, Canvas apps, Power Automate, SharePoint, Power Pages',
        points: {
          a: { lead: 'Міграція даних та автоматизація', text: 'для ритейлу й автомобільної сфери з інтеграцією систем під ключ' },
          b: { lead: 'Canvas-застосунки та Power Automate', text: 'для фарми, з Power Platform Pipelines і SharePoint' },
          c: { lead: 'Інструмент тестування Dataverse', text: 'з автоматизованими тестами, внутрішній R&D' },
          d: { lead: 'Кастомізація Power Pages', text: 'для комерційного транспорту, JavaScript та jQuery, кілька місяців' },
        },
      },
      junior: {
        role: 'Junior Software Engineer', company: 'EPAM Systems', period: 'липень 2022 – червень 2023', context: 'Біотех та внутрішні проєкти',
        stack: 'Dynamics 365 CE, plugins, NUnit, Power Apps, Kafka, Ubuntu',
        points: {
          a: { lead: 'Інтеграція Dynamics 365 CE', text: 'для замовлень з нового джерела під час переходу у хмарну CRM' },
          b: { lead: 'Плагіни та воркфлови', text: 'з юніт-тестами (NUnit, TDD)' },
          c: { lead: 'Внутрішній застосунок Power Platform', text: 'з Power Automate та SharePoint' },
          d: { lead: 'Застосунок, що читає з Kafka', text: 'розгорнув і налаштував на Ubuntu в хмарі' },
        },
      },
    },
  },
  ai: {
    title: 'Як я працюю з AI',
    intro: 'Щодня користуюся Claude Code і перетворив свій робочий процес на команди.',
    steps: {
      investigate: { command: '/investigate-task', name: 'Дослідити', text: 'Зрозуміти задачу та знайти причину, перш ніж змінювати код.' },
      implement: { command: '/implement-task', name: 'Реалізувати', text: 'Зробити зміну за моїми правилами розробки та git.' },
      release: { command: '/release', name: 'Випустити', text: 'Довести готову зміну до релізу.' },
    },
    extra: 'Також написав власні скіли для роботи з тестовими даними та створював агентів у Microsoft Copilot Studio.',
  },
  skills: {
    title: 'Навички та сертифікати',
    groups: {
      platform: { name: 'Dynamics 365 та Power Platform', items: 'Dynamics 365 CE, Dataverse, plugins, Canvas and model-driven apps, Power Automate, PCF, Copilot Studio, Power Platform Pipelines' },
      code: { name: 'Код', items: 'C#, .NET, TypeScript, React, Fluent UI, Custom APIs, REST' },
      azure: { name: 'Azure та постачання', items: 'Functions, Blob Storage, Logic Apps, Azure DevOps, Git, CI/CD, NUnit, xUnit, TDD' },
      also: { name: 'Також працював з', items: 'Power Pages, Azure Service Bus, Kafka, Jenkins (як користувач)' },
    },
    certificates: 'Сертифікати',
  },
  contact: {
    title: 'Контакти',
    text: 'Якщо шукаєте фахівця з Dynamics 365 чи Power Platform, напишіть мені.',
    education: 'Магістр з кібербезпеки, Одеський національний політехнічний університет',
    languages: 'Англійська (професійний робочий рівень), українська (рідна)',
  },
};
