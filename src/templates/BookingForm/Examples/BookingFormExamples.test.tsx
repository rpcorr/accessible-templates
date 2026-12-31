import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BookingFormExamples } from './BookingFormExamples';

describe('BookingFormExamples', () => {
  it('renders the booking form with its initial appointment step', () => {
    render(<BookingFormExamples />);

    expect(
      screen.getByRole('heading', { name: 'Booking Details' }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('group', { name: 'Booking type' }),
    ).toBeInTheDocument();

    expect(screen.getByRole('radio', { name: 'Appointment' })).toBeChecked();

    expect(screen.getByPlaceholderText('YYYY-MM-DD')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument();
  });

  it('switches to accommodation booking dates', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByRole('radio', { name: 'Accommodation' }));

    expect(
      screen.getByRole('group', { name: 'Accommodation dates' }),
    ).toBeInTheDocument();

    expect(screen.queryByLabelText('Appointment date')).not.toBeInTheDocument();
  });

  it('shows a validation error when proceeding without selecting an appointment date', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    expect(screen.getByPlaceholderText('YYYY-MM-DD')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('proceeds to the booking time step after selecting a valid appointment date', () => {
    render(<BookingFormExamples />);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');

    fireEvent.change(screen.getByPlaceholderText('YYYY-MM-DD'), {
      target: { value: formattedDate },
    });

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    expect(
      screen.getByRole('heading', { name: 'Booking Time' }),
    ).toBeInTheDocument();
  });

  it('proceeds to contact information after selecting an appointment time', () => {
    render(<BookingFormExamples />);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');

    fireEvent.change(screen.getByPlaceholderText('YYYY-MM-DD'), {
      target: { value: formattedDate },
    });

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    fireEvent.click(screen.getByRole('radio', { name: '9:00 AM' }));

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    expect(
      screen.getByRole('heading', { name: 'Contact Information' }),
    ).toBeInTheDocument();
  });

  it('shows validation errors when contact information is missing', () => {
    render(<BookingFormExamples />);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');

    fireEvent.change(screen.getByPlaceholderText('YYYY-MM-DD'), {
      target: { value: formattedDate },
    });

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    fireEvent.click(screen.getByRole('radio', { name: '9:00 AM' }));

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    expect(document.getElementById('fullName')).toHaveAttribute(
      'aria-invalid',
      'true',
    );

    expect(document.getElementById('email')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('proceeds to Review & Confirm with valid contact information', () => {
    render(<BookingFormExamples />);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');

    fireEvent.change(screen.getByPlaceholderText('YYYY-MM-DD'), {
      target: { value: formattedDate },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.click(screen.getByLabelText('9:00 AM'));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: 'Alex Smith' },
    });

    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: 'alex@example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      screen.getByRole('heading', { name: 'Review & Confirm' }),
    ).toBeInTheDocument();
  });

  it('proceeds to Booking Time after selecting valid accommodation dates', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByLabelText('Accommodation'));

    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 1);

    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + 3);

    const formatDate = (date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-');

    const dateInputs = screen.getAllByPlaceholderText('YYYY-MM-DD');

    fireEvent.change(dateInputs[0], {
      target: { value: formatDate(checkIn) },
    });

    fireEvent.change(dateInputs[1], {
      target: { value: formatDate(checkOut) },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      screen.getByRole('heading', { name: 'Booking Time' }),
    ).toBeInTheDocument();
  });

  it('proceeds to Contact Information after selecting an accommodation check-in time', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByLabelText('Accommodation'));

    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 1);

    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + 3);

    const formatDate = (date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-');

    const dateInputs = screen.getAllByPlaceholderText('YYYY-MM-DD');

    fireEvent.change(dateInputs[0], {
      target: { value: formatDate(checkIn) },
    });

    fireEvent.change(dateInputs[1], {
      target: { value: formatDate(checkOut) },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.change(screen.getByLabelText(/Check-in time/), {
      target: { value: '16:00' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      screen.getByRole('heading', { name: 'Contact Information' }),
    ).toBeInTheDocument();
  });

  it('preserves accommodation dates and check-in time when navigating back', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByLabelText('Accommodation'));

    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 1);

    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + 3);

    const formatDate = (date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-');

    const dateInputs = screen.getAllByPlaceholderText('YYYY-MM-DD');

    fireEvent.change(dateInputs[0], {
      target: { value: formatDate(checkIn) },
    });

    fireEvent.change(dateInputs[1], {
      target: { value: formatDate(checkOut) },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    const checkInTime = screen.getByLabelText(/Check-in time/);

    fireEvent.change(checkInTime, {
      target: { value: '16:00' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(screen.getByLabelText(/Check-in time/)).toHaveValue('16:00');

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    const returnedDateInputs = screen.getAllByPlaceholderText('YYYY-MM-DD');

    expect(returnedDateInputs[0]).toHaveValue(formatDate(checkIn));
    expect(returnedDateInputs[1]).toHaveValue(formatDate(checkOut));
  });

  it('displays accommodation details and contact information in the review step', () => {
    render(<BookingFormExamples />);

    fireEvent.click(screen.getByLabelText('Accommodation'));

    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 1);

    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + 3);

    const formatDate = (date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-');

    const dateInputs = screen.getAllByPlaceholderText('YYYY-MM-DD');

    fireEvent.change(dateInputs[0], {
      target: { value: formatDate(checkIn) },
    });

    fireEvent.change(dateInputs[1], {
      target: { value: formatDate(checkOut) },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.change(screen.getByLabelText(/Check-in time/), {
      target: { value: '16:00' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: 'Alex Smith' },
    });

    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: 'alex@example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByText('Accommodation')).toBeInTheDocument();
    expect(screen.getByText(checkIn.toLocaleDateString())).toBeInTheDocument();
    expect(screen.getByText(checkOut.toLocaleDateString())).toBeInTheDocument();
    expect(screen.getByText('16:00')).toBeInTheDocument();
    expect(screen.getByText('Alex Smith')).toBeInTheDocument();
    expect(screen.getByText('alex@example.com')).toBeInTheDocument();
  });

  it('displays the confirmation message after submitting a valid appointment booking', async () => {
    render(<BookingFormExamples />);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, '0'),
      String(tomorrow.getDate()).padStart(2, '0'),
    ].join('-');

    fireEvent.change(screen.getByPlaceholderText('YYYY-MM-DD'), {
      target: { value: formattedDate },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.click(screen.getByLabelText('9:00 AM'));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: 'Alex Smith' },
    });

    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: 'alex@example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    fireEvent.click(
      screen.getByRole('button', { name: /submit|confirm booking/i }),
    );

    expect(
      await screen.findByText('Your booking has been submitted successfully.'),
    ).toBeInTheDocument();
  });
});
