import React from 'react'
import plus from '../../../assets/plus.svg'

function CreateEvent() {
  //   const { setEventModalOpen } = useContext()
  return (
    <button
      className="flex items-center p-2 border rounded-full shadow-md hover:shadow-2xl"
      //   onClick={() => setEventModalOpen(true)}
    >
      <img src={plus} alt="create event" className="w-7 h-7" />
      <span className="pl-3 pr-7">Create</span>
    </button>
  )
}

export default CreateEvent
