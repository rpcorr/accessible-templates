export type ComponentCategory =
  | 'Buttons & Actions'
  | 'Content & Feedback'
  | 'Data Display'
  | 'Form Controls'
  | 'Navigation'
  | 'Overlays & Menus';

export type ComponentItem = {
  name: string;
  path: string;
  description: string;
};

export type ComponentGroup = {
  category: ComponentCategory;
  description: string;
  components: ComponentItem[];
};

export const componentGroups: ComponentGroup[] = [
  {
    category: 'Buttons & Actions',
    description:
      'Accessible components for triggering actions, submitting forms, and interacting with interface controls.',
    components: [
      {
        name: 'Button',
        path: '/buttons-actions/button',
        description:
          'An accessible button for triggering an action or submitting a form.',
      },
    ],
  },
  {
    category: 'Content & Feedback',
    description:
      'Accessible components for presenting information, communicating status, and providing feedback about user actions or system processes.',
    components: [
      {
        name: 'Accordion',
        path: '/content-feedback/accordion',
        description:
          'An expandable and collapsible section for showing and hiding related content.',
      },
      {
        name: 'Alert',
        path: '/content-feedback/alert',
        description:
          'A component for communicating important messages and feedback to users.',
      },
      {
        name: 'Badge',
        path: '/content-feedback/badge',
        description:
          'A compact label for identifying categories, statuses, and other contextual information.',
      },
      {
        name: 'Countdown Timer',
        path: '/content-feedback/countdown-timer',
        description:
          'A countdown timer that displays the remaining days, hours, minutes, and seconds, with screen reader announcements for the start, periodic updates, and completion.',
      },
      {
        name: 'Disclosure',
        path: '/content-feedback/disclosure',
        description:
          'An interactive control that allows users to show or hide related content.',
      },
      {
        name: 'Loading Spinner',
        path: '/content-feedback/loading-spinner',
        description:
          'A visual indicator that communicates that an operation is in progress.',
      },
      {
        name: 'Progress Indicator',
        path: '/content-feedback/progress-indicator',
        description:
          'A component for communicating the progress of an operation or task, with linear and circular presentations, optional animated progress values through animateOnView, and support for reduced-motion preferences.',
      },
      {
        name: 'Status',
        path: '/content-feedback/status',
        description:
          'A component for communicating the current status of an item or process.',
      },
      {
        name: 'Tabs',
        path: '/content-feedback/tab',
        description:
          'An accessible component for organizing related content into selectable sections, with keyboard navigation, horizontal and vertical orientations, and responsive scrolling on smaller screens.',
      },
      {
        name: 'Toast',
        path: '/content-feedback/toast',
        description:
          "A temporary notification for communicating dynamic information or feedback without interrupting the user's current task.",
      },
    ],
  },
  {
    category: 'Data Display',
    description:
      'Accessible components for presenting structured information in a clear, organized, and usable format.',
    components: [
      {
        name: 'Area Chart',
        path: '/data-display/area-chart',
        description:
          'An accessible chart for displaying numerical values and emphasizing changes in magnitude over time or across categories using filled areas, with support for multiple overlapping data series, positive and negative values, optional grid lines, a series legend, and an accessible data table.',
      },
      {
        name: 'Bar Chart',
        path: '/data-display/bar-chart',
        description:
          'An accessible chart for comparing numerical values across categories, with vertical and horizontal orientations, single-series and grouped bar charts for comparing multiple datasets, category labels, numerical values, a series legend, optional grid lines and a numerical axis, optional animated entrance effects through animateOnView, reduced-motion support, and an accessible data table that supports both single and grouped datasets.',
      },
      {
        name: 'Donut Chart',
        path: '/data-display/donut-chart',
        description:
          'An accessible chart for displaying proportions across categories, with standard and exploded layouts, optional fade-and-rotation or staggered segment entrance animations through animateOnView and animationType, reduced-motion support, a hollow centre, and a visible legend showing category labels, numerical values, and percentages.',
      },
      {
        name: 'Line Chart',
        path: '/data-display/line-chart',
        description:
          'An accessible chart for displaying trends and changes in numerical values over time or across categories, with support for multiple data series, distinct line styles and markers, a series legend, axis labels, grid lines, optional left-to-right line reveal and data marker animations through animateOnView, reduced-motion support, and an accessible data table.',
      },
      {
        name: 'Pie Chart',
        path: '/data-display/pie-chart',
        description:
          'An accessible chart for displaying proportions across categories, with standard and exploded layouts, category labels, numerical values and percentages, an accessible legend, and a semantic data table.',
      },
      {
        name: 'Stacked Bar Chart',
        path: '/data-display/stacked-bar-chart',
        description:
          'An accessible chart for comparing category totals and individual contributions using stacked bar segments, with support for multiple datasets, positive and negative values, a series legend, optional grid lines, a numerical axis, and an accessible data table with category values and totals.',
      },
      {
        name: 'Card',
        path: '/data-display/card',
        description:
          'A flexible content container for presenting related information, with optional headers and footers, default and elevated variants, and support for custom content.',
      },
      {
        name: 'List',
        path: '/data-display/list',
        description:
          'An accessible component for presenting related items in ordered or unordered lists, with configurable list markers, custom styling, and support for rich content.',
      },
      {
        name: 'Photo Gallery',
        path: '/data-display/photo-gallery',
        description:
          'An accessible image gallery for displaying collections of photographs in grid, masonry, justified, stacked deck, or mosaic layouts, with configurable column counts, optional image captions, category filtering with animated fade-out and fade-in transitions, an interactive lightbox for viewing larger images, optional hover zoom and hover lift effects, image overlays, caption reveal on hover and keyboard focus, fade-in animations on scroll, staggered entrance animations, responsive layouts, natural image dimension detection for justified layouts, manual Previous and Next navigation for the stacked deck layout, automatic slideshow playback with configurable intervals and accessible Play and Pause controls, automatic pause on hover and keyboard focus, eleven configurable mosaic tile-reveal patterns including four directional, four diagonal, centre-to-corners, corners-to-centre, and randomized transitions, and reduced-motion support for visual animations and transitions.',
      },
      {
        name: 'Statistic',
        path: '/data-display/statistic',
        description:
          'A component for presenting key numbers, measurements, and summary information, with optional descriptions and support for use in cards and dashboards.',
      },
      {
        name: 'Table',
        path: '/data-display/table',
        description:
          'An accessible data table for displaying structured information, with support for sorting, striped rows, horizontal scrolling, frozen columns, and empty states.',
      },
    ],
  },
  {
    category: 'Form Controls',
    description:
      'Accessible form controls for collecting, entering, selecting, and editing user input.',
    components: [
      {
        name: 'Checkbox',
        path: '/form-controls/checkbox',
        description:
          'A control that allows users to select or deselect one or more options.',
      },
      {
        name: 'Colour Picker',
        path: '/form-controls/colour-picker',
        description:
          'A control that allows users to select a colour using a native colour picker or enter a HEX colour value.',
      },
      {
        name: 'Combobox',
        path: '/form-controls/combobox',
        description:
          'An editable input that allows users to filter and select from a list of options.',
      },
      {
        name: 'Date Picker',
        path: '/form-controls/date-picker',
        description:
          'A control that allows users to enter or select a date from a calendar.',
      },
      {
        name: 'Date Range Picker',
        path: '/form-controls/date-range-picker',
        description:
          'A control that allows users to enter or select a start date and end date from a calendar.',
      },
      {
        name: 'File Upload',
        path: '/form-controls/file-upload',
        description: 'A control for selecting one or more files to upload.',
      },

      {
        name: 'Multi-Step Form',
        path: '/form-controls/multi-step-form',
        description:
          'A form that guides users through a series of steps to collect information, with validation and review before submission.',
      },
      {
        name: 'Number Input',
        path: '/form-controls/number-input',
        description:
          'A single-line input for entering and editing numeric values.',
      },
      {
        name: 'Password Input',
        path: '/form-controls/password-input',
        description:
          'An accessible password input with show and hide functionality, configurable password requirements, validation support, and password strength estimation.',
      },
      {
        name: 'Radio Group',
        path: '/form-controls/radio-group',
        description:
          'A group of mutually exclusive options where users can select one choice.',
      },
      {
        name: 'Search Box',
        path: '/form-controls/search-box',
        description:
          'A search input that allows users to enter and submit a search query.',
      },
      {
        name: 'Search Combobox',
        path: '/form-controls/search-combobox',
        description:
          'A search input that filters and presents matching suggestions for users to select.',
      },
      {
        name: 'Select',
        path: '/form-controls/select',
        description:
          'A control that allows users to choose an option from a list.',
      },
      {
        name: 'Signature Field',
        path: '/form-controls/signature-field',
        description:
          'A control that allows users to draw a signature using a mouse, finger, or stylus, or enter a typed signature as an alternative.',
      },
      {
        name: 'Slider',
        path: '/form-controls/slider',
        description:
          'A control that allows users to select a numeric value within a defined range.',
      },
      {
        name: 'Switch',
        path: '/form-controls/switch',
        description:
          'A control for toggling a setting between on and off states.',
      },
      {
        name: 'Text Input',
        path: '/form-controls/text-input',
        description: 'A single-line input for entering and editing text.',
      },
      {
        name: 'Textarea',
        path: '/form-controls/textarea',
        description: 'A multi-line input for entering and editing longer text.',
      },
      {
        name: 'Time Picker',
        path: '/form-controls/time-picker',
        description: 'A control that allows users to enter or select a time.',
      },
    ],
  },
  {
    category: 'Navigation',
    description:
      'Accessible components that help users understand their location, move between pages, and navigate interface content.',
    components: [
      {
        name: 'Breadcrumbs',
        path: '/navigations/breadcrumbs',
        description:
          "A navigational trail that communicates the user's location within a website or application.",
      },
      {
        name: 'Carousel',
        path: '/navigations/carousel',
        description:
          'A component for navigating between slides of content, images, or cards with accessible controls and screen-reader support.',
      },
      {
        name: 'Multi-Item Carousel',
        path: '/navigations/multi-item-carousel',
        description:
          'A carousel that displays multiple items at once, allowing users to browse collections of content or cards with accessible controls.',
      },
      {
        name: 'Navigation',
        path: '/navigations/navigation',
        description:
          'A component for providing links to pages or sections of an application.',
      },
      {
        name: 'Pagination',
        path: '/navigations/pagination',
        description:
          'A control for navigating between pages of related content.',
      },
      {
        name: 'Skip Link',
        path: '/navigations/skip-link',
        description:
          'Keyboard-accessible links that let users bypass repeated content and jump directly to the main content or another important page section.',
      },
      {
        name: 'Tree View',
        path: '/navigations/tree-view',
        description:
          'A hierarchical navigation component that allows users to explore expandable and collapsible parent and child items using keyboard navigation and optional single or multiple selection.',
      },
    ],
  },
  {
    category: 'Overlays & Menus',
    description:
      'Accessible components for displaying additional content, presenting actions, and managing temporary interface layers.',
    components: [
      {
        name: 'Context Menu',
        path: '/overlays-menus/context-menu',
        description:
          'A menu opened by right-click, the Context Menu key, or Shift+F10, with keyboard navigation and typeahead support.',
      },
      {
        name: 'Dropdown',
        path: '/overlays-menus/dropdown',
        description:
          'A menu component for presenting a list of actions or options.',
      },
      {
        name: 'Menu Button',
        path: '/overlays-menus/menu-button',
        description:
          'A button that opens a menu of actions with keyboard navigation and focus management.',
      },
      {
        name: 'Modal Dialog',
        path: '/overlays-menus/modal',
        description:
          'A dialog that temporarily interrupts the page to present information or request user interaction.',
      },
      {
        name: 'Popover',
        path: '/overlays-menus/popover',
        description:
          'A non-modal overlay for displaying contextual information, actions, and interactive content without trapping focus.',
      },
      {
        name: 'Tooltip',
        path: '/overlays-menus/tooltip',
        description:
          'A component for providing additional contextual information about an interface element.',
      },
    ],
  },
];

export const categories = componentGroups.map((group) => group.category);
