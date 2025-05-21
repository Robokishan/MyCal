import React from 'react'
import CreateEvent from '../EventButton/page'
import MiniCalendar from '../MiniCalendar/page'

function Sidebar() {
  return (
    <aside className="p-5 w-64 border">
      <CreateEvent />
      <MiniCalendar />

      {/* <SmallCalendar /> */}

      {/* <LabelDisplayer /> */}
    </aside>
  )
}

export default Sidebar
