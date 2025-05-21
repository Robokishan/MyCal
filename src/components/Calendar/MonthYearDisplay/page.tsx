import dayjs from 'dayjs'
// import dayjs from 'dayjs'

function MonthYearDisplay({ monthIndex }: { monthIndex: number }) {
  return (
    <span>
      {dayjs(new Date(dayjs().year(), monthIndex)).format('MMMM YYYY')}
    </span>
  )
}

export default MonthYearDisplay
