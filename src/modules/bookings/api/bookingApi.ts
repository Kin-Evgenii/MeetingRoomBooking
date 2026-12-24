import type {Booking, BookingInput} from "../model/booking.types";
import {request} from "../../../shared/api/request";

const BASE = '/api/bookings';

export function getBookings(date: string) {
    return request<Booking[]>(`${BASE}?date=${encodeURIComponent(date)}`, {});
}

export function createBooking(data: BookingInput) {
    return request<Booking>(`${BASE}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
    })
}

export function updateBooking(id: string, data: BookingInput) {
    return request<Booking>(`${BASE}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
    })
}

export function deleteBooking(id: string) {
    return request<void>(`${BASE}/${id}`, {
        method: 'DELETE',
    })
}