import { CalendarEvent } from '../types';
import { getWeekDates, formatDate, parseISODate, isSameDay, getDayName } from '../utils/dateUtils';

interface WeekViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onTimeSlotClick: (date: Date, hour: number) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const WeekView = ({ currentDate, events, onTimeSlotClick, onEventClick }: WeekViewProps) => {
  const weekDates = getWeekDates(currentDate);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getEventsForDayAndHour = (date: Date, hour: number): CalendarEvent[] => {
    return events.filter(event => {
      const eventStart = parseISODate(event.start_time);
      const eventEnd = parseISODate(event.end_time);

      if (event.all_day && isSameDay(eventStart, date)) {
        return hour === 0;
      }

      return (
        isSameDay(eventStart, date) &&
        eventStart.getHours() === hour
      );
    });
  };

  const today = new Date();

  return (
    <div className="flex-1 bg-white rounded-lg shadow overflow-hidden">
      <div className="grid grid-cols-8 border-b sticky top-0 bg-white z-10">
        <div className="px-2 py-3 text-center text-sm font-semibold text-gray-700 border-r">
          Time
        </div>
        {weekDates.map((date, index) => {
          const isToday = isSameDay(date, today);
          return (
            <div
              key={index}
              className={`px-2 py-3 text-center border-r last:border-r-0 ${
                isToday ? 'bg-blue-50' : ''
              }`}
            >
              <div className="text-xs text-gray-500">{getDayName(date.getDay()).slice(0, 3)}</div>
              <div
                className={`text-lg font-semibold ${
                  isToday
                    ? 'bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto'
                    : 'text-gray-700'
                }`}
              >
                {date.getDate()}
              </div>
            </div>
          );
        })}
      </div>
      <div className="overflow-auto" style={{ maxHeight: '600px' }}>
        {hours.map(hour => (
          <div key={hour} className="grid grid-cols-8 border-b" style={{ minHeight: '60px' }}>
            <div className="px-2 py-2 text-xs text-gray-500 text-right border-r">
              {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
            </div>
            {weekDates.map((date, index) => {
              const dayEvents = getEventsForDayAndHour(date, hour);
              return (
                <div
                  key={index}
                  className="px-1 py-1 border-r last:border-r-0 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => onTimeSlotClick(date, hour)}
                >
                  <div className="space-y-1">
                    {dayEvents.map(event => (
                      <div
                        key={event.id}
                        className="text-xs px-2 py-1 rounded cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: event.color, color: 'white' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                      >
                        <div className="font-medium truncate">{event.title}</div>
                        {!event.all_day && (
                          <div className="text-xs opacity-90">
                            {parseISODate(event.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
