import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const SidebarCalendar: React.FC = () => {
  const [value, setValue] = React.useState(new Date());
  return (
    <div className="my-4">
      <Calendar
        onChange={setValue}
        value={value}
        className="rounded-lg shadow border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        calendarType="iso8601"
      />
    </div>
  );
};

export default SidebarCalendar;
