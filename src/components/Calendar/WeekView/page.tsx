import { useEffect, useRef, useState } from 'react'
import '../../../css/WeekView.css'

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')) // "00", "01", etc.
const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

function timeToMinutes(time: any) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

function getEventLayout(events: any) {
  // Group overlapping events per day
  return events.map((event: any, index: any) => {
    const eventStart = timeToMinutes(event.start)
    const eventEnd = timeToMinutes(event.end)
    const overlapping = events.filter((e: any, i: any) => {
      if (i === index) return false
      const s = timeToMinutes(e.start)
      const eEnd = timeToMinutes(e.end)
      return (
        Math.max(s, eventStart) < Math.min(eEnd, eventEnd) &&
        e.day === event.day
      )
    })

    const total = overlapping.length + 1
    const indexInGroup = overlapping.filter(
      (e: any) => timeToMinutes(e.start) < eventStart
    ).length

    return {
      ...event,
      top: eventStart,
      height: eventEnd - eventStart,
      width: 100 / total,
      left: (100 / total) * indexInGroup
    }
  })
}

function prepareEventsForDay(eventsForDay: any) {
  const sorted = [...eventsForDay]
    .map((event, index) => ({
      ...event,
      startMinutes: timeToMinutes(event.start),
      endMinutes: timeToMinutes(event.end),
      index
    }))
    .sort((a, b) => a.startMinutes - b.startMinutes)

  const lanes: any = [] // Each lane is a list of events with no overlap

  sorted.forEach((event) => {
    let placed = false
    for (let i = 0; i < lanes.length; i++) {
      const lane = lanes[i]
      if (lane[lane.length - 1].endMinutes <= event.startMinutes) {
        lane.push(event)
        event.lane = i
        placed = true
        break
      }
    }
    if (!placed) {
      event.lane = lanes.length
      lanes.push([event])
    }
  })

  const totalLanes = lanes.length

  return sorted.map((event) => ({
    ...event,
    top: event.startMinutes,
    height: event.endMinutes - event.startMinutes,
    width: 100 / totalLanes,
    left: (event.lane * 100) / totalLanes
  }))
}

const mockEvents = [
  { day: 1, start: '09:00', end: '10:30', title: 'Meeting A' }, // Monday
  { day: 1, start: '09:15', end: '10:00', title: 'Meeting B' },
  // { day: 1, start: '09:45', end: '11:00', title: 'Meeting C' },
  // { day: 1, start: '09:45', end: '11:15', title: 'Meeting D' },
  { day: 2, start: '14:00', end: '15:00', title: 'Solo Event' }, // Tuesday
  { day: 6, start: '12:00', end: '13:00', title: 'Solo Event' } // Tuesday
]

const WeekView = () => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const [now, setNow] = useState(new Date())

  const events = getEventLayout(mockEvents)

  useEffect(() => {
    const updateNow = () => setNow(new Date())
    updateNow()
    const timeout = setTimeout(() => {
      updateNow()
      const interval = setInterval(updateNow, 60000)
      intervalRef.current = interval
    }, (60 - now.getSeconds()) * 1000 - now.getMilliseconds())
    return () => {
      clearTimeout(timeout)
      clearInterval(intervalRef.current!)
    }
  }, [])

  const todayIndex = now.getDay()
  const minutesSinceMidnight = now.getHours() * 60 + now.getMinutes()
  const topOffset = (minutesSinceMidnight / 60) * 60

  const eventsPerDay: any = Array.from({ length: 7 }, () => [])

  mockEvents.forEach((event) => {
    eventsPerDay[event.day].push(event)
  })

  const positionedEvents = eventsPerDay.map(prepareEventsForDay)

  return (
    <div className="calendar-wrapper">
      <div className="calendar-container">
        <div className="header-row">
          <div className="time-header-cell" />
          {days.map((day, idx) => (
            <div key={idx} className="day-header-cell">
              {day}
            </div>
          ))}
        </div>

        <div className="calendar-grid">
          <div className="time-column">
            {hours.map((hour, idx) => (
              <div key={idx} className="time-cell">
                {hour}:00
              </div>
            ))}
          </div>

          {days.map((_, dayIdx) => (
            <div key={dayIdx} className="day-column">
              {dayIdx === todayIndex && (
                <div
                  className="current-time-line"
                  style={{ top: `${topOffset}px` }}
                />
              )}

              {hours.map((_, hourIdx) => (
                <div key={hourIdx} className="time-slot" />
              ))}

              {/* Render events for this day */}
              {/* {events
                .filter((e: any) => e.day === dayIdx)
                .map((e: any, i: number) => (
                  <div
                    key={i}
                    className="event-box"
                    style={{
                      top: `${e.top}px`,
                      height: `${e.height}px`,
                      width: `${e.width}%`,
                      left: `${e.left}%`
                    }}
                  >
                    {e.title}
                  </div>
                ))} */}

              {positionedEvents[dayIdx]?.map((e: any, i: number) => (
                <div
                  key={i}
                  className="event-box"
                  style={{
                    top: `${e.top}px`,
                    height: `${e.height}px`,
                    width: `${e.width}%`,
                    left: `${e.left}%`
                  }}
                >
                  {e.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeekView
