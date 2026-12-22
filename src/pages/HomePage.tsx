import { Link } from 'react-router';

export function HomePage() {
  return (
    <main className="stack">
      <section aria-labelledby="home-heading">
        <h2 id="home-heading">Accessible Components &amp; Templates</h2>

        <p>
          Explore a collection of reusable, accessible UI components and
          practical page templates built with React, TypeScript, and modern web
          standards.
        </p>

        <p>
          Accessibility is treated as a core requirement throughout the project,
          with a focus on semantic HTML, keyboard interaction, focus management,
          responsive behaviour, and screen reader support.
        </p>

        <ul>
          <li>
            <Link to="/components">Explore Accessible Components</Link>
          </li>
          <li>
            <Link to="/templates">Explore Accessible Templates</Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="components-heading">
        <h3 id="components-heading">Accessible Components</h3>

        <p>
          Browse a collection of reusable UI components and interaction patterns
          designed to help developers build accessible web interfaces.
        </p>

        <p>
          Components are organized into categories to make it easier to find the
          functionality you need.
        </p>

        <ul>
          <li>Buttons &amp; Actions</li>
          <li>Content &amp; Feedback</li>
          <li>Data Display</li>
          <li>Form Controls</li>
          <li>Navigation</li>
          <li>Overlays &amp; Menus</li>
        </ul>

        <p>
          <Link to="/components">Browse All Components</Link>
        </p>
      </section>

      <section aria-labelledby="templates-heading">
        <h3 id="templates-heading">Accessible Templates</h3>

        <p>
          Explore practical page templates that bring multiple accessible
          components together to create complete interface experiences.
        </p>

        <p>
          Templates demonstrate how individual components can work together in
          common web application scenarios, with attention to usability,
          consistent layouts, and accessible interactions.
        </p>

        <ul>
          <li>Registration forms and data entry experiences</li>
          <li>Search and results pages</li>
          <li>Financial dashboards and data visualizations</li>
        </ul>

        <p>
          <Link to="/templates">Browse All Templates</Link>
        </p>
      </section>

      <section aria-labelledby="accessibility-heading">
        <h3 id="accessibility-heading">Accessibility First</h3>

        <p>
          Accessibility is considered throughout design, development, and
          testing. Components and templates are developed with attention to:
        </p>

        <ul>
          <li>Semantic HTML and accessible names</li>
          <li>Keyboard navigation and visible focus indicators</li>
          <li>Appropriate focus management</li>
          <li>Screen reader compatibility</li>
          <li>Responsive layouts and behaviour</li>
          <li>Accessible form controls and validation</li>
          <li>Reduced motion preferences</li>
        </ul>

        <p>
          <strong>Accessibility target:</strong> Designed and tested with WCAG
          2.2 Level AA accessibility requirements in mind.
        </p>
      </section>

      <section aria-labelledby="documentation-heading">
        <h3 id="documentation-heading">Documentation &amp; Examples</h3>

        <p>
          Each component and template includes practical examples and supporting
          information to help developers understand its implementation and
          accessibility considerations.
        </p>

        <ul>
          <li>Interactive examples and usage guidance</li>
          <li>Component properties and configuration</li>
          <li>Accessibility considerations and implementation details</li>
          <li>Practical demonstrations of components working together</li>
        </ul>
      </section>

      <section aria-labelledby="technology-heading">
        <h3 id="technology-heading">Built With Modern Web Technologies</h3>

        <p>
          This project uses React, TypeScript, Vite, CSS Modules, and Vitest to
          develop, style, and test reusable UI components and templates.
        </p>
      </section>

      <section aria-labelledby="explore-heading">
        <h3 id="explore-heading">Explore the Library</h3>

        <p>
          Whether you're looking for an individual UI component or a more
          complete page example, explore the library for practical approaches to
          building accessible web interfaces.
        </p>

        <ul>
          <li>
            <Link to="/components">Browse the Component Library</Link>
          </li>
          <li>
            <Link to="/templates">Browse the Template Library</Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
