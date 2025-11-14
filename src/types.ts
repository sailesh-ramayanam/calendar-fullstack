export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  color: string;
  location: string;
  all_day: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ViewMode = 'month' | 'week' | 'day';
