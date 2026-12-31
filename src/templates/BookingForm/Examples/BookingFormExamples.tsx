import { useState } from 'react';

import { MultiStepForm } from '../../../components/FormControls/MultiStepForm';
import type { MultiStepFormStep } from '../../../components/FormControls/MultiStepForm';

import { DatePicker } from '../../../components/FormControls/DatePickers/DatePicker';
import { DateRangePicker } from '../../../components/FormControls/DatePickers/DateRangePicker/DateRangePicker';
import { TimePicker } from '../../../components/FormControls/TimePicker';
import { RadioGroup } from '../../../components/FormControls/RadioGroup';
import { TextInput } from '../../../components/FormControls/TextInput';

import {
  initialBookingFormValues,
  validateBookingContact,
  validateBookingDetails,
  validateBookingTime,
  type BookingFormValues,
} from './BookingFormValidation';

import styles from './BookingFormExamples.module.css';

export function BookingFormExamples() {
  const [values, setValues] = useState<BookingFormValues>(
    initialBookingFormValues,
  );

  const appointmentTimeOptions = [
    { value: '09:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '13:00', label: '1:00 PM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:00', label: '3:00 PM' },
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const steps: MultiStepFormStep<BookingFormValues>[] = [
    {
      id: 'booking-details',
      title: 'Booking Details',
      description: 'Choose your booking type and dates.',
      content: ({ errors }) => (
        <div className={styles.bookingDetails}>
          <RadioGroup
            id="bookingType"
            name="bookingType"
            label="Booking type"
            options={[
              { value: 'appointment', label: 'Appointment' },
              { value: 'accommodation', label: 'Accommodation' },
            ]}
            value={values.bookingType}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                bookingType: value as BookingFormValues['bookingType'],
              }))
            }
            required
          />

          {values.bookingType === 'appointment' ? (
            <DatePicker
              label="Appointment date"
              name="appointmentDate"
              value={values.appointmentDate}
              minDate={today}
              onChange={(date) =>
                setValues((previous) => ({
                  ...previous,
                  appointmentDate: date,
                }))
              }
              required
              error={errors.appointmentDate}
            />
          ) : (
            <DateRangePicker
              label="Accommodation dates"
              name="dateRange"
              value={values.dateRange}
              minDate={today}
              onChange={(range) =>
                setValues((previous) => ({
                  ...previous,
                  dateRange: range,
                }))
              }
              required
              error={errors.startDate || errors.endDate}
            />
          )}
        </div>
      ),
      validate: validateBookingDetails,
    },
    {
      id: 'booking-time',
      title: 'Booking Time',
      description: 'Choose a booking time or accommodation check-in time.',
      content: ({ errors }) =>
        values.bookingType === 'appointment' ? (
          <RadioGroup
            id="appointmentTime"
            name="appointmentTime"
            label="Available appointment times"
            options={appointmentTimeOptions}
            value={values.appointmentTime}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                appointmentTime: value,
              }))
            }
            required
            error={errors.appointmentTime}
          />
        ) : (
          <TimePicker
            id="checkInTime"
            name="checkInTime"
            label="Check-in time"
            description="Choose an arrival time between 3:00 PM and 10:00 PM."
            value={values.checkInTime}
            min="15:00"
            max="22:00"
            step={900}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                checkInTime: value,
              }))
            }
            required
            error={errors.checkInTime}
          />
        ),
      validate: validateBookingTime,
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      description: 'Enter the contact details for this booking.',
      content: ({ errors }) => (
        <>
          <TextInput
            id="fullName"
            name="fullName"
            label="Full name"
            value={values.fullName}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                fullName: value,
              }))
            }
            autoComplete="name"
            required
            error={errors.fullName}
          />

          <TextInput
            id="email"
            name="email"
            type="email"
            label="Email address"
            value={values.email}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                email: value,
              }))
            }
            autoComplete="email"
            required
            error={errors.email}
          />

          <TextInput
            id="phone"
            name="phone"
            type="tel"
            label="Phone number (optional)"
            value={values.phone}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                phone: value,
              }))
            }
            autoComplete="tel"
          />
        </>
      ),
      validate: validateBookingContact,
    },
    {
      id: 'review',
      title: 'Review & Confirm',
      description: 'Review your booking information before submitting.',
      content: () => (
        <div className={styles.review}>
          <section className={styles.reviewSection}>
            <h3>Booking Details</h3>

            <p>
              <strong>Booking type:</strong>{' '}
              {values.bookingType === 'appointment'
                ? 'Appointment'
                : 'Accommodation'}
            </p>

            {values.bookingType === 'appointment' ? (
              <p>
                <strong>Appointment date:</strong>{' '}
                {values.appointmentDate?.toLocaleDateString() ?? 'Not selected'}
              </p>
            ) : (
              <>
                <p>
                  <strong>Check-in date:</strong>{' '}
                  {values.dateRange.startDate?.toLocaleDateString() ??
                    'Not selected'}
                </p>
                <p>
                  <strong>Check-out date:</strong>{' '}
                  {values.dateRange.endDate?.toLocaleDateString() ??
                    'Not selected'}
                </p>
              </>
            )}

            <p>
              <strong>
                {values.bookingType === 'appointment'
                  ? 'Appointment time:'
                  : 'Check-in time:'}
              </strong>{' '}
              {values.bookingType === 'appointment'
                ? values.appointmentTime || 'Not selected'
                : values.checkInTime || 'Not selected'}
            </p>
          </section>

          <section className={styles.reviewSection}>
            <h3>Contact Information</h3>
            <p>
              <strong>Full name:</strong> {values.fullName}
            </p>
            <p>
              <strong>Email address:</strong> {values.email}
            </p>
            <p>
              <strong>Phone number:</strong> {values.phone || 'Not provided'}
            </p>
          </section>
        </div>
      ),
    },
  ];

  const handleSubmit = async (submittedValues: BookingFormValues) => {
    // Simulate a successful local booking submission.
    await Promise.resolve(submittedValues);
  };

  return (
    <div className={styles.container}>
      <MultiStepForm
        steps={steps}
        values={values}
        onSubmit={handleSubmit}
        completionMessage="Your booking has been submitted successfully."
      />
    </div>
  );
}
