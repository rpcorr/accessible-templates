# Booking Form

## Overview

The Booking Form is an accessible, multi-step booking workflow demonstrating how reusable form components can be combined to support appointment scheduling and accommodation bookings.

Users can select booking dates, choose available times, enter contact information, review their selections, and submit their booking.

The example uses locally defined demonstration data. It does not connect to an external booking service or live availability system.

## Features

- Appointment and accommodation booking options.
- Single-date selection for appointments.
- Check-in and check-out date selection for accommodation.
- Appointment time selection using available demonstration time slots.
- Check-in time selection.
- Contact information collection and validation.
- Step-by-step navigation with Back and Next controls.
- Retention of entered information when navigating between steps.
- Booking review before submission.
- Accessible submission confirmation.
- Field-level validation and error feedback.

## Components Used

| Component         | Purpose                                                           |
| ----------------- | ----------------------------------------------------------------- |
| Date Picker       | Selects an appointment date.                                      |
| Date Range Picker | Selects accommodation check-in and check-out dates.               |
| Time Picker       | Selects an accommodation check-in time.                           |
| Radio Group       | Selects booking type and available appointment times.             |
| Text Input        | Collects contact information.                                     |
| Multi-Step Form   | Manages form progression, validation, navigation, and submission. |

## Booking Workflow

The form contains four steps.

### 1. Booking Details

Users choose between Appointment and Accommodation.

- Appointment bookings require a single future date.
- Accommodation bookings require check-in and check-out dates.
- Check-out must be later than check-in.

### 2. Booking Time

The available time selection depends on the booking type.

- Appointment bookings provide a selection of available time slots.
- Accommodation bookings use a time picker for check-in time.

### 3. Contact Information

Users provide their contact details.

- Full name is required.
- Email address is required and validated.
- Phone number is optional.

### 4. Review & Confirm

Users review their booking details and contact information before submission.

After successful submission, an accessible confirmation message is displayed.

## Validation

Validation is handled through a separate `BookingFormValidation.ts` module.

The validation functions include:

- `isValidEmail()` – checks email address format.
- `validateBookingDetails()` – validates booking type and selected dates.
- `validateBookingTime()` – ensures a required booking time is selected.
- `validateBookingContact()` – validates required contact information.

The form prevents progression when required information is missing or invalid.

## Accessibility

The Booking Form is designed with WCAG 2.2 Level AA accessibility requirements in mind.

Accessibility considerations include:

- Semantic form controls and meaningful labels.
- Required-field indicators.
- Programmatically associated validation messages.
- Accessible error summaries.
- Keyboard-accessible form navigation.
- Focus management between steps.
- Screen reader announcements for validation and submission feedback.
- Retention of entered information when navigating between steps.
- Clear review and confirmation feedback.

## Project Structure

```text
src/templates/BookingForm/
├── BookingForm.tsx
├── index.ts
└── Examples/
    ├── BookingFormExamples.tsx
    ├── BookingFormExamples.module.css
    ├── BookingFormExamples.test.tsx
    └── BookingFormValidation.ts
```

## Testing

The Booking Form includes targeted Vitest and React Testing Library tests covering:

- Initial form rendering.
- Booking type selection.
- Required date validation.
- Appointment booking progression.
- Appointment time selection.
- Contact information validation.
- Review step navigation.
- Accommodation date-range selection.
- Accommodation check-in time selection.
- Back navigation and retained form values.
- Accommodation review details.
- Successful booking submission.

Run the tests using:

```bash
npx vitest run src/templates/BookingForm/Examples/BookingFormExamples.test.tsx
```

## Limitations

This is a demonstration workflow. Appointment time slots and booking availability are locally defined. Submitting the form simulates a successful booking and does not create an actual reservation.
