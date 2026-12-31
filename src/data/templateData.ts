export type TemplateCategory =
  | 'Forms'
  | 'User Interfaces'
  | 'Search & Discovery'
  | 'Dashboards';

export type TemplateItem = {
  name: string;
  path: string;
  description: string;
  components: string[];
};

export type TemplateGroup = {
  category: TemplateCategory;
  description: string;
  templates: TemplateItem[];
};

export const templateGroups: TemplateGroup[] = [
  {
    category: 'Forms',
    description:
      'Accessible form layouts for collecting information and completing common tasks.',
    templates: [
      {
        name: 'Registration Form',
        path: '/templates/registration-form',
        description:
          'A registration form demonstrating accessible inputs, validation, error messages and submission feedback.',
        components: [
          'Text Input',
          'Email Input',
          'Password Input',
          'Checkbox',
          'Select',
          'Button',
        ],
      },
      //   {
      //     name: 'Contact & Support Form',
      //     path: '/templates/contact-support',
      //     description:
      //       'A contact form with accessible fields, message validation and submission feedback.',
      //     components: [
      //       'Text Input',
      //       'Email Input',
      //       'Textarea',
      //       'Select',
      //       'Button',
      //       'Toast',
      //     ],
      //   },
      {
        name: 'Booking Form',
        path: '/templates/booking-form',
        description:
          'An accessible multi-step booking workflow demonstrating appointment and accommodation dates, time selection, form validation, review and confirmation.',
        components: [
          'Date Picker',
          'Date Range Picker',
          'Time Picker',
          'Multi-Step Form',
          'Radio Group',
          'Text Input',
        ],
      },
      //   {
      //     name: 'Job Application Form',
      //     path: '/templates/job-application',
      //     description:
      //       'An application form demonstrating structured fields, file uploads and accessible validation.',
      //     components: [
      //       'Text Input',
      //       'Email Input',
      //       'Select',
      //       'File Upload',
      //       'Textarea',
      //       'Button',
      //     ],
      //   },
    ],
  },
  //   {
  //     category: 'User Interfaces',
  //     description:
  //       'Common account and application interfaces with accessible navigation and controls.',
  //     templates: [
  //       {
  //         name: 'Settings Page',
  //         path: '/templates/settings',
  //         description:
  //           'A settings interface with accessible preferences, toggles and grouped form controls.',
  //         components: ['Tabs', 'Switch', 'Checkbox', 'Select', 'Button'],
  //       },
  //       {
  //         name: 'User Profile & Account Page',
  //         path: '/templates/user-profile',
  //         description:
  //           'A profile and account interface for displaying personal details and managing account information.',
  //         components: ['Card', 'Tabs', 'Text Input', 'Avatar', 'Button'],
  //       },
  //     ],
  //   },
  {
    category: 'Search & Discovery',
    description:
      'Interfaces for finding information, browsing content and discovering events.',
    templates: [
      {
        name: 'Search & Results Form',
        path: '/templates/search-results-form',
        description:
          'A searchable results interface with filtering, pagination and accessible result announcements.',
        components: [
          'Search Box',
          'Combobox',
          'Category Filter',
          'Pagination',
          'Breadcrumbs',
          'Status',
        ],
      },
      //   {
      //     name: 'Events Listing & Registration',
      //     path: '/templates/events',
      //     description:
      //       'An events listing with search, filtering, event details and registration actions.',
      //     components: [
      //       'Card',
      //       'Search Box',
      //       'Date Picker',
      //       'Pagination',
      //       'Button',
      //     ],
      //   },
    ],
  },
  {
    category: 'Dashboards',
    description:
      'Data-rich interfaces demonstrating accessible information presentation and controls.',
    templates: [
      {
        name: 'Financial Dashboard',
        path: '/templates/financial-dashboard',
        description:
          'A financial overview featuring income and expenses, progress indicators and accessible charts.',
        components: [
          'Card',
          'Progress Indicator',
          'Bar Chart',
          'Donut Chart',
          'Line Chart',
        ],
      },
      //   {
      //     name: 'User Management Dashboard',
      //     path: '/templates/user-management',
      //     description:
      //       'An administrative dashboard for viewing, searching and managing user records.',
      //     components: [
      //       'Card',
      //       'Search Box',
      //       'Data Table',
      //       'Pagination',
      //       'Badge',
      //       'Dialog',
      //     ],
      //   },
    ],
  },
];

export const templateCategories = templateGroups.map((group) => group.category);
