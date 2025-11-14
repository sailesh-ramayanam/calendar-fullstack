import { CalendarEvent } from '../types';
import { formatDate, parseISODate } from '../utils/dateUtils';

interface DayViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onTimeSlotClick: (hour: number) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const DayView = ({ currentDate, events, onTimeSlotClick, onEventClick }: DayViewProps) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getEventsForHour = (hour: number): CalendarEvent[] => {
    return events.filter(event => {
      const eventStart = parseISODate(event.start_time);
      const eventEnd = parseISODate(event.end_time);
      const eventDate = formatDate(eventStart);
      const targetDate = formatDate(currentDate);

      if (eventDate !== targetDate) return false;

      if (event.all_day) {
        return hour === 0;
      }

      return eventStart.getHours() === hour;
    });
  };

  return (
    <div className="flex-1 bg-white rounded-lg shadow overflow-hidden">
      <div className="border-b px-4 py-3 bg-gray-50">
        <h2 className="text-xl font-bold text-gray-800">
          {currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </h2>
      </div>
      <div className="overflow-auto" style={{ maxHeight: '600px' }}>
        {hours.map(hour => {
          const hourEvents = getEventsForHour(hour);
          return (
            <div key={hour} className="grid grid-cols-8 border-b" style={{ minHeight: '80px' }}>
              <div className="px-4 py-2 text-sm text-gray-500 text-right border-r col-span-1">
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </div>
              <div
                className="col-span-7 px-4 py-2 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => onTimeSlotClick(hour)}
              >
                <div className="space-y-2">
                  {hourEvents.map(event => (
                    <div
                      key={event.id}
                      className="px-4 py-3 rounded-lg cursor-pointer hover:opacity-80 transition-opacity shadow-sm"
                      style={{ backgroundColor: event.color, color: 'white' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(event);
                      }}
                    >
                      <div className="font-semibold text-base">{event.title}</div>
                      {!event.all_day && (
                        <div className="text-sm opacity-90 mt-1">
                          {parseISODate(event.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
                          {parseISODate(event.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      )}
                      {event.location && (
                        <div className="text-sm opacity-90 mt-1">📍 {event.location}</div>
                      )}
                      {event.description && (
                        <div className="text-sm opacity-90 mt-2">{event.description}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
