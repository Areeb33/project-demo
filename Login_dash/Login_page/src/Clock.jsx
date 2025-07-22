import React from 'react'
import "./Clock.css";
const Clock = () => {
  return (
    <div className='clockBox'>
        <div className='twelve'>12</div>
        <div className='three'>3</div>
        <div className='six'>6</div>
        <div className='nine'>9</div>
        <div className='minuteHand'></div>
    </div>
  )
}

export default Clock