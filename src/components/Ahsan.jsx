import React, { useState } from 'react'

const Ahsan = () => {

  const [person,setPerson]=useState(
    {
      name:"Ahsan Ali",
      age:22,
      address:"attoki"
    }
  )
  return (
    <div>
      My name is ahsan
      <h1>hooks</h1>
       allow function to have acces to state and other react features without using classes
       <h1>what is the life cycle of hooks </h1>
       <h2>1-mounting</h2>
       ctreate app 
       <h2>2-updating </h2>
       us kay ander coponent bnae usay update krne
       <h2>3-did-mounting</h2>
       un component ko delete krne 
      
    </div>
  )
}

export default Ahsan
