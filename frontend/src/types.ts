export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  time?: string;
  description?: string;
}

export interface EventFormData {
  title: string;
  date: string;
  time: string;
  description: string;
}