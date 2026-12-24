import type {Booking, BookingInput} from "./booking.types";


function convertTimeToMinutes(time: string): number | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes
}

export function validationBooking (
    input: BookingInput,
    bookings: Booking[],
    editingId?: string,
    now = new Date(),
):string | null {

  const date = new Date(`${input.date}T00:00:00`);
  const [year, month, day] = input.date.split('-').map(Number);

  const WORK_START = 540;
  const WORK_END = 1080;
  const MIN_DURATION = 30;
  const MAX_DURATION = 120;

  if (
      !/^\d{4}-\d{2}-\d{2}$/.test(input.date) ||
      date.getFullYear() !== year ||
      date.getMonth() + 1 !== month ||
      date.getDate() !== day
  ) {
    return 'Некорректная дата.';
  }

  const start = convertTimeToMinutes(input.start);
  const end = convertTimeToMinutes(input.end);

  if (start === null || end === null) return 'Некоректное время'

  if (start < WORK_START || end > WORK_END) return 'Рабочий день с 09:00 до 18:00'

  if (start >= end) return 'Начало должно быть раньше окончания.';

  if ( end - start < MIN_DURATION || end - start > MAX_DURATION ) return 'Длительность должна быть от 30 до 120 минут.';

  const bookingStart = new Date(`${input.date}T${input.start}:00`);

  if (bookingStart.getTime() < now.getTime()) {
    return 'Нельзя бронировать прошедшее время.';
  }

  const conflict = bookings.some(booking =>
      booking.id !== editingId &&
      booking.date === input.date &&
      input.start < booking.end &&
      booking.start < input.end
  )

  if (conflict)  return 'Это время уже забронировано.';

  return null;

}