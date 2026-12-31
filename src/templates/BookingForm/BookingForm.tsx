import { PageLayout } from '../../components/PageLayout/PageLayout';
import { BookingFormExamples } from './Examples/BookingFormExamples';

export function BookingFormPage() {
  return (
    <PageLayout
      title="Booking Form"
      parentLabel="Templates"
      parentHref="/templates"
    >
      <p>
        An accessible multi-step booking form that guides users through
        selecting booking dates, choosing an available appointment time,
        providing contact information, and reviewing their booking details
        before submission.
      </p>

      <p>
        <strong>Accessibility target:</strong> Designed and tested with WCAG 2.2
        Level AA accessibility requirements in mind.
      </p>

      <div className="stack">
        <h3>Components</h3>
        <p>
          Date Picker, Date Range Picker, Time Picker, Radio Group, Text Input,
          and Multi-Step Form.
        </p>

        <h3>Data Sources</h3>
        <p>
          Demonstration booking dates and appointment time slots are provided
          locally. No external booking service or live availability system is
          connected.
        </p>

        <h3>Demonstrates</h3>
        <ul>
          <li>Selecting single-day or multi-day bookings.</li>
          <li>Choosing booking dates and date ranges.</li>
          <li>Selecting from available appointment time slots.</li>
          <li>Entering contact information.</li>
          <li>Validating booking details before proceeding.</li>
          <li>Navigating between steps while retaining entered information.</li>
          <li>Reviewing booking details before final submission.</li>
          <li>Displaying an accessible booking confirmation.</li>
        </ul>
      </div>

      <h3>Booking Form Example</h3>
      <BookingFormExamples />
    </PageLayout>
  );
}
