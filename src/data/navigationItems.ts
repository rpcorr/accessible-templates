import type { NavigationItem } from '../components/Navigations/Navigation/Navigation.types';

export const navigationItems: NavigationItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
  },
  {
    id: 'components',
    label: 'Components',
    children: [
      {
        id: 'actions',
        label: 'Buttons & Actions',
        children: [
          {
            id: 'button',
            label: 'Button',
            href: '/buttons-actions/button',
          },
        ],
      },
      {
        id: 'content-feedback',
        label: 'Content & Feedback',
        children: [
          {
            id: 'accordion',
            label: 'Accordion',
            href: '/content-feedback/accordion',
          },
          {
            id: 'alert',
            label: 'Alert',
            href: '/content-feedback/alert',
          },
          {
            id: 'countdown-timer',
            label: 'Countdown Timer',
            href: '/content-feedback/countdown-timer',
          },
          {
            id: 'disclosure',
            label: 'Disclosure',
            href: '/content-feedback/disclosure',
          },
          {
            id: 'loading-spinner',
            label: 'Loading Spinner',
            href: '/content-feedback/loading-spinner',
          },
          {
            id: 'progress-indicator',
            label: 'Progress Indicator',
            href: '/content-feedback/progress-indicator',
          },
          {
            id: 'status',
            label: 'Status',
            href: '/content-feedback/status',
          },
          {
            id: 'tab',
            label: 'Tab',
            href: '/content-feedback/tab',
          },
        ],
      },

      {
        id: 'data-display',
        label: 'Data Display',
        children: [
          {
            id: 'charts',
            label: 'Charts',
            children: [
              {
                id: 'area-chart',
                label: 'Area Chart',
                href: '/data-display/area-chart',
              },
              {
                id: 'bar-chart',
                label: 'Bar Chart',
                href: '/data-display/bar-chart',
              },
              {
                id: 'donut-chart',
                label: 'Donut Chart',
                href: '/data-display/donut-chart',
              },
              {
                id: 'line-chart',
                label: 'Line Chart',
                href: '/data-display/line-chart',
              },
              {
                id: 'pie-chart',
                label: 'Pie Chart',
                href: '/data-display/pie-chart',
              },
              {
                id: 'stacked-bar-chart',
                label: 'Stacked Bar Chart',
                href: '/data-display/stacked-bar-chart',
              },
            ],
          },
          {
            id: 'card',
            label: 'Card',
            href: '/data-display/card',
          },
          {
            id: 'list',
            label: 'List',
            href: '/data-display/list',
          },
          {
            id: 'photo-gallery',
            label: 'Photo Gallery',
            href: '/data-display/photo-gallery',
          },
          {
            id: 'statistic',
            label: 'Statistic',
            href: '/data-display/statistic',
          },
          {
            id: 'table',
            label: 'Table',
            href: '/data-display/table',
          },
        ],
      },

      {
        id: 'form-controls',
        label: 'Form Controls',
        children: [
          {
            id: 'checkbox',
            label: 'Checkbox',
            href: '/form-controls/checkbox',
          },
          {
            id: 'colour-picker',
            label: 'Colour Picker',
            href: '/form-controls/colour-picker',
          },
          {
            id: 'combobox',
            label: 'Combobox',
            href: '/form-controls/combobox',
          },
          {
            id: 'datepicker',
            label: 'Date Picker',
            href: '/form-controls/date-picker',
          },
          {
            id: 'fileupload',
            label: 'File Upload',
            href: '/form-controls/file-upload',
          },
          {
            id: 'number-input',
            label: 'Number Input',
            href: '/form-controls/number-input',
          },
          {
            id: 'multi-step-form',
            label: 'Multi-Step Form',
            href: '/form-controls/multi-step-form',
          },
          {
            id: 'password-input',
            label: 'Password Input',
            href: '/form-controls/password-input',
          },
          {
            id: 'radio-group',
            label: 'Radio Group',
            href: '/form-controls/radio-group',
          },
          {
            id: 'search-box',
            label: 'Search Box',
            href: '/form-controls/search-box',
          },
          {
            id: 'search-combobox',
            label: 'Search Combobox',
            href: '/form-controls/search-combobox',
          },
          {
            id: 'select',
            label: 'Select',
            href: '/form-controls/select',
          },
          {
            id: 'signature-field',
            label: 'Signature Field',
            href: '/form-controls/signature-field',
          },
          {
            id: 'slider',
            label: 'Slider',
            href: '/form-controls/slider',
          },
          {
            id: 'switch',
            label: 'Switch',
            href: '/form-controls/switch',
          },
          {
            id: 'textarea',
            label: 'Textarea',
            href: '/form-controls/textarea',
          },
          {
            id: 'text-input',
            label: 'Text Input',
            href: '/form-controls/text-input',
          },
          {
            id: 'time-picker',
            label: 'Time Picker',
            href: '/form-controls/time-picker',
          },
        ],
      },

      {
        id: 'navigation',
        label: 'Navigations',
        children: [
          {
            id: 'breadcrumbs',
            label: 'Breadcrumbs',
            href: '/navigations/breadcrumbs',
          },
          {
            id: 'carousel',
            label: 'Carousel',
            href: '/navigations/carousel',
          },
          {
            id: 'multi-item-carousel',
            label: 'Multi-Item Carousel',
            href: '/navigations/multi-item-carousel',
          },
          {
            id: 'navigation-component',
            label: 'Navigation',
            href: '/navigations/navigation',
          },
          {
            id: 'pagination',
            label: 'Pagination',
            href: '/navigations/pagination',
          },
          {
            id: 'skip-link',
            label: 'Skip Link',
            href: '/navigations/skip-link',
          },
          {
            id: 'tree-view',
            label: 'Tree View',
            href: '/navigations/tree-view',
          },
        ],
      },
      {
        id: 'overlays-menus',
        label: 'Overlays & Menus',
        children: [
          {
            id: 'context-menu',
            label: 'Context Menu',
            href: '/overlays-menus/context-menu',
          },
          {
            id: 'dropdown',
            label: 'Dropdown',
            href: '/overlays-menus/dropdown',
          },
          {
            id: 'menu-button',
            label: 'Menu Button',
            href: '/overlays-menus/menu-button',
          },
          {
            id: 'modal',
            label: 'Modal Dialog',
            href: '/overlays-menus/modal',
          },
          {
            id: 'popover',
            label: 'Popover',
            href: '/overlays-menus/popover',
          },
          {
            id: 'tooltip',
            label: 'Tooltip',
            href: '/overlays-menus/tooltip',
          },
        ],
      },
    ],
  },
  {
    id: 'templates',
    label: 'Templates',
    children: [
      {
        id: 'booking-form',
        label: 'Booking Form',
        href: '/templates/booking-form',
      },

      {
        id: 'financial-dashboard',
        label: 'Financial Dashboard',
        href: '/templates/financial-dashboard',
      },
      {
        id: 'registration-form',
        label: 'Registration Form',
        href: '/templates/registration-form',
      },
      {
        id: 'search-results',
        label: 'Search Results Form',
        href: '/templates/search-results-form',
      },
    ],
  },
];
