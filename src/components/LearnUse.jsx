import React, { useState } from 'react'

const LearnUse = () => {
    const [color,setcolor]=useState('black')
  
    const [name,setName]=useState('ahsan')
    const [fatherName,setFatherName]=useState('abdul qayyum')
    
  return (
    <div>
      <h1>i print color is {color}</h1>
      <button type='button' onClick={()=>setcolor('blue')}>click me</button>
      <button type='button' onClick={()=>setcolor('green')}>click me 2</button>
      <button type='button' onClick={()=>setcolor('parrot')}>click me 3</button>
      <button type='button' onClick={()=>setcolor('red')}>click me 4</button><hr></hr>
      
      <h1>my name is {name}{color}{fatherName}</h1>
      <button type='button' onClick={()=>setName('abdul qayyum')}>click me father name</button>
      <h1>my father name is {fatherName}</h1>

      
    </div>
  )
}

export default LearnUse
