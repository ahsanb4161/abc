import React, { useState } from 'react'
// rafce 
const LearnOne = () => {

const [color,setcolor]=useState('red');
const [count,setCount]=useState(0)


  return (
    <div>
      <h1>My favciour color is {color}</h1>
      <button type='button' onClick={()=>setcolor('green')}>Clicl me</button>
      <button type='button' onClick={()=>setcolor('yellow')}>click me 2</button>
    </div>
  )
}

export default LearnOne
