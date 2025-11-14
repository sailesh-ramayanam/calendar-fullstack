import { CalendarEvent } from '../types';

const API_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/calendar-events`;

const getHeaders = () => ({
  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
});

export const fetchEvents = async (start?: string, end?: string): Promise<CalendarEvent[]> => {
  let url = API_URL;
  if (start && end) {
    url += `?start=${start}&end=${end}`;
  }

  const response = await fetch(url, {
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }

  return response.json();
};

export const createEvent = async (event: Omit<CalendarEvent, 'id' | 'created_at' | 'updated_at'>): Promise<CalendarEvent> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    throw new Error('Failed to create event');
  }

  return response.json();
};

export const updateEvent = async (event: CalendarEvent): Promise<CalendarEvent> => {
  const response = await fetch(API_URL, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    throw new Error('Failed to update event');
  }

  return response.json();
};

export const deleteEvent = async (eventId: string): Promise<void> => {
  const response = await fetch(`${API_URL}/${eventId}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete event');
  }
};
