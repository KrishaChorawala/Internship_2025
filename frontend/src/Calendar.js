import React from 'react';
import { calendar } from './data';
import './dashboard.css';

export default function Calendar() {
  const days = [
    [null, null, null, 1, 2, 3, 4],
    [5, 6, 7, 8, 9, 10, 11],
    [12, 13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24, 25],
    [26, 27, 28, 29, null, null, null],
  ];

  return (
    <div className="calendar">
      <div className="calendar-header">
        {calendar.month} {calendar.year}
      </div>
      <table>
        <thead>
          <tr>
            <th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th>
            <th>Fri</th><th>Sat</th><th>Sun</th>
          </tr>
        </thead>
        <tbody>
          {days.map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => (
                <td
                  key={j}
                  className={
                    day && calendar.selectedDates.includes(day)
                      ? 'calendar-current'
                      : ''
                  }
                >
                  {day || ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}