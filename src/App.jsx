import { useState } from 'react'
import './App.css'

function App() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [selectedDay, setSelectedDay] = useState(null)

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const weekDays = ['日', '月', '火', '水', '木', '金', '土']
  //日曜は0土曜は6
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
  const blank = Array.from({ length: firstDayOfMonth }, () => null)

  const daysArrayWithMonth = [...blank, ...daysArray]

  if (currentMonth < 0) {
    setCurrentYear(prev => prev - 1)
    setCurrentMonth(11)
  }
  if (currentMonth > 11) {
    setCurrentYear(prev => prev + 1)
    setCurrentMonth(0)
  }


  return (
    <>
      <h1>カレンダー{currentYear} {currentMonth + 1}月 </h1>
      <div className='calendar'>
        {weekDays.map((day, index) => (
          <div key={index} className='weekday'>{day}</div>
        )
        )}
        {daysArrayWithMonth.map((day, index) => (
          <div key={index}
            className={`day ${day!==null&&day === selectedDay ? 'selected' : ''}`}
            onClick={() => setSelectedDay(day)}>
            {day}
          </div>
        ))}
      </div>
      <br />
      <button onClick={() => {
  setCurrentMonth(prev => {
    if (prev === 0) {
      setCurrentYear(y => y - 1);
      return 11;
    }
    return prev - 1;
  });
  setSelectedDay(null);
}}>
  前月
</button>

<button onClick={() => {
  setCurrentMonth(prev => {
    if (prev === 11) {
      setCurrentYear(y => y + 1);
      return 0;
    }
    return prev + 1;
  });
  setSelectedDay(null);
}}>
  次月
</button>
    </>
  )
}

export default App




