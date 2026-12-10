import type { Booking } from '@/types/booking';
import type { Room } from '@/types/room';

type ErrorResponse = {
  message?: string;
};

const apiUrl = import.meta.env.VITE_API_URL;

export async function fetchRooms(): Promise<Room[]> {
  const res = await fetch(apiUrl + '/rooms');

  if (!res.ok) {
    throw new Error('oops, something went wrong!');
  }

  return await res.json();
}

export async function createBooking(
  booking: Omit<Booking, 'id' | 'createdAt'>
): Promise<Booking> {
  const res = await fetch(apiUrl + '/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  }).catch(() => {
    throw new Error('No connection to the server. Try again.');
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ?? 'Could not send the review. Try again.'
    );
  }

  return await res.json();
}
