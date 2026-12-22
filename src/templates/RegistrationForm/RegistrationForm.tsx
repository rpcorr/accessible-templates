import { PageLayout } from '../../components/PageLayout/PageLayout';
import { RegistrationFormExample } from './Examples/RegistrationFormExamples';
import {
  basicRegistrationConfig,
  extendedRegistrationConfig,
} from '../../data/registrationFormConfigs';

export function RegistrationFormPage() {
  return (
    <PageLayout
      title="Registration Form"
      parentLabel="Templates"
      parentHref="/templates"
    >
      <p>
        An example registration form that combines accessible form controls to
        collect personal information, validate user input, and provide clear
        feedback. The form is configuration-driven, allowing fields, field
        groups, validation rules, and password requirements to be customized.
      </p>

      <p>
        <strong>Accessibility target:</strong> Designed and tested with WCAG 2.2
        Level AA accessibility requirements in mind.
      </p>

      <div className="stack">
        <h3>Components</h3>

        <p>
          Text Input, Password Input, Select, Checkbox, Textarea, Alert and
          Button.
        </p>

        <h3>Data sources</h3>

        <p>
          Country and account type options are provided through a separate data
          file and imported into the registration form.
        </p>

        <h3>Demonstrates</h3>

        <ul>
          <li>
            Collecting personal information using different form controls.
          </li>
          <li>
            Configuring field types, visibility, required settings, and field
            groups independently.
          </li>
          <li>
            Adding custom text, email, telephone, select, checkbox, and textarea
            fields through configuration.
          </li>
          <li>
            Applying configurable minimum and maximum character limits to
            supported text fields.
          </li>
          <li>Validating form input when the user submits the form.</li>
          <li>
            Creating a password with configurable requirements and a strength
            indicator.
          </li>
          <li>
            Confirming a password by comparing the password and confirmation
            fields.
          </li>
          <li>
            Providing an accessible error summary with links to invalid fields
            and moving focus to the summary after unsuccessful submission.
          </li>
          <li>Clearing field errors when users correct their input.</li>
          <li>Grouping related form fields using fieldsets and legends.</li>
          <li>
            Resetting the form after successful submission and announcing
            confirmation feedback to screen reader users.
          </li>
        </ul>
      </div>

      <h3>Full Registration Form Example</h3>

      <RegistrationFormExample config={extendedRegistrationConfig} />

      <h3>Basic Registration Form Example</h3>

      <p>
        A simplified registration form that collects essential personal
        information, account credentials, and agreement to the terms and
        conditions.
      </p>

      <RegistrationFormExample config={basicRegistrationConfig} />
    </PageLayout>
  );
}
