import axios from 'axios';
import { CalendarEvent } from './types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const eventAPI = {
  getAllEvents: async (): Promise<CalendarEvent[]> => {
    const response = await api.get('/events');
    return response.data;
  },

  createEvent: async (event: Omit<CalendarEvent, 'id'>): Promise<CalendarEvent> => {
    const response = await api.post('/events', event);
    return response.data;
  },

  updateEvent: async (id: number, event: Partial<CalendarEvent>): Promise<CalendarEvent> => {
    const response = await api.put(`/events/${id}`, event);
    return response.data;
  },

  deleteEvent: async (id: number): Promise<void> => {
    await api.delete(`/events/${id}`);
  },

  getEventsByDate: async (date: string): Promise<CalendarEvent[]> => {
    const response = await api.get(`/events/date/${date}`);
    return response.data;
  },
};