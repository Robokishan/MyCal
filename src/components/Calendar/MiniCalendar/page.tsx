import React from 'react'
import MonthNavigator from '../MonthNavigator/page'
import MonthYearDisplay from '../MonthYearDisplay/page'

function MiniCalendar() {
  return (
    <div className="mt-9">
      <header className="flex justify-between">
        <p className="font-bold text-gray-500">
          <MonthYearDisplay monthIndex={5} />
        </p>

        {/* these empty outer divs keep the Navigators in place */}
        <div>
          {/* <MonthNavigator onChevronClick={handleChevronClick} /> */}
          <MonthNavigator />
        </div>
      </header>
    </div>
  )
}

export default MiniCalendar

// <div className="grid grid-cols-7 grid-rows-6">
//   {/* first display the top row of day initials */}
//   {currentMonth[0].map((day, dayIndex) => (
//     <span key={dayIndex} className="py-1 text-sm text-center">
//       {day.format('dd').charAt(0)}
//     </span>
//   ))}

//   {/* now display the actual days as buttons */}
//   {currentMonth.map((week, weekIndex) => (
//     <React.Fragment key={weekIndex}>
//       {week.map((day, dayIndex) => (
//         <button
//           key={dayIndex}
//           className={`py-1 w-full ${getCurrentDayClass(day)}`}
//           onClick={() => {
//             setSmallCalendarMonth(currentMonthIndex)
//             setSelectedDayInSmallCal(day)
//           }}
//         >
//           <span className="text-sm">{day.format('D')}</span>
//         </button>
//       ))}
//     </React.Fragment>
//   ))}
// </div>
