import { CalendarEvent } from '../types';
import { getDaysInMonth, getFirstDayOfMonth, isSameDay, parseISODate, getShortDayName } from '../utils/dateUtils';

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const MonthView = ({ currentDate, events, onDateClick, onEventClick }: MonthViewProps) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const days: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }

  const getEventsForDay = (date: Date | null): CalendarEvent[] => {
    if (!date) return [];
    return events.filter(event => {
      const eventStart = parseISODate(event.start_time);
      const eventEnd = parseISODate(event.end_time);
      return isSameDay(eventStart, date) ||
             (eventStart < date && eventEnd >= date && event.all_day);
    });
  };

  const today = new Date();

  return (
    <div className="flex-1 bg-white rounded-lg shadow overflow-hidden">
      <div className="grid grid-cols-7 border-b">
        {[0, 1, 2, 3, 4, 5, 6].map(day => (
          <div key={day} className="px-2 py-3 text-center text-sm font-semibold text-gray-700 border-r last:border-r-0">
            {getShortDayName(day)}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 auto-rows-fr" style={{ minHeight: '600px' }}>
        {days.map((date, index) => {
          const dayEvents = getEventsForDay(date);
          const isToday = date && isSameDay(date, today);
          const isCurrentMonth = date !== null;

          return (
            <div
              key={index}
              className={`border-r border-b last:border-r-0 p-2 cursor-pointer hover:bg-gray-50 transition-colors ${
                !isCurrentMonth ? 'bg-gray-50' : ''
              }`}
              onClick={() => date && onDateClick(date)}
            >
              {date && (
                <>
                  <div className="flex justify-between items-start mb-1">
                    <span
                      className={`text-sm font-medium ${
                        isToday
                          ? 'bg-blue-600 text-white rounded-full w-7 h-7 flex items-center justify-center'
                          : 'text-gray-700'
                      }`}
                    >
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map(event => (
                      <div
                        key={event.id}
                        className="text-xs px-2 py-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: event.color, color: 'white' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick(event);
                        }}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-gray-500 px-2">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
