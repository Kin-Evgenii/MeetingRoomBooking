import { http, HttpResponse } from 'msw';
import type { Booking, BookingInput } from '../model/booking.types';
import { validationBooking } from '../model/booking.validation';

const bookings: Booking[] = [];

export const handlers = [
  http.get('/api/bookings', ({ request }) => {
    const date = new URL(request.url).searchParams.get('date');

    return HttpResponse.json(
      bookings.filter((booking) => booking.date === date),
    );
  }),

  http.post('/api/bookings', async ({ request }) => {
    const input = (await request.json()) as BookingInput;
    const now = new Date();
    const validationError = validationBooking(input, [], undefined, now);

    if (validationError) {
      return HttpResponse.json(
        { message: validationError },
        { status: 400 },
      );
    }

    const conflict = validationBooking(input, bookings, undefined, now);

    if (conflict) {
      return HttpResponse.json(
        { message: conflict },
        { status: 409 },
      );
    }

    const booking: Booking = {
      ...input,
      id: crypto.randomUUID(),
    };

    bookings.push(booking);

    return HttpResponse.json(booking, { status: 201 });
  }),
];
