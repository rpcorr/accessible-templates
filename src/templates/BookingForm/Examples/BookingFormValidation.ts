import type { DateRange } from '../../../components/FormControls/DatePickers/DateRangePicker/DateRangePicker';

export type BookingType = 'appointment' | 'accommodation';

export interface BookingFormValues {
  bookingType: BookingType;
  appointmentDate: Date | null;
  dateRange: DateRange;
  appointmentTime: string;
  checkInTime: string;
  fullName: string;
  email: string;
  phone: string;
}

export const initialBookingFormValues: BookingFormValues = {
  bookingType: 'appointment',
  appointmentDate: null,
  dateRange: {
    startDate: null,
    endDate: null,
  },
  appointmentTime: '',
  checkInTime: '',
  fullName: '',
  email: '',
  phone: '',
};

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateBookingDetails(
  values: BookingFormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.bookingType === 'appointment') {
    if (!values.appointmentDate) {
      errors.appointmentDate = 'Select an appointment date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const selectedDate = new Date(values.appointmentDate);
      selectedDate.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        errors.appointmentDate = 'Choose today or a future date.';
      }
    }
  }

  if (values.bookingType === 'accommodation') {
    const { startDate, endDate } = values.dateRange;

    if (!startDate) {
      errors.startDate = 'Select a check-in date.';
    }

    if (!endDate) {
      errors.endDate = 'Select a check-out date.';
    }

    if (startDate && endDate) {
      const checkIn = new Date(startDate);
      const checkOut = new Date(endDate);

      checkIn.setHours(0, 0, 0, 0);
      checkOut.setHours(0, 0, 0, 0);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (checkIn < today) {
        errors.startDate = 'Choose today or a future check-in date.';
      }

      if (checkOut <= checkIn) {
        errors.endDate = 'Check-out must be after check-in.';
      }
    }
  }

  return errors;
}

export function validateBookingTime(
  values: BookingFormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.bookingType === 'appointment' && !values.appointmentTime) {
    errors.appointmentTime = 'Select an available appointment time.';
  }

  if (values.bookingType === 'accommodation' && !values.checkInTime) {
    errors.checkInTime = 'Select a check-in time.';
  }

  return errors;
}

export function validateBookingContact(
  values: BookingFormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}
