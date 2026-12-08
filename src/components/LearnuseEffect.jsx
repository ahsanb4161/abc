import React, { useEffect, useState } from 'react'

const LearnuseEffect = () => {
    // const [abc,setAbc]=useState(0);
    const [xyz,setXyz]=useState(0);


    useEffect(()=>{
        setTimeout(()=>{
            // setAbc((abc)=>abc+1)
            setXyz((xyz)=>xyz+1)
        })
    },[])


  return (

    <div>
      {/* <h1>Learn USeEffect</h1> */}
      {/* <h1>My count is {abc}</h1> */}
      <h1>my cunt is {xyz}</h1>
    </div>
  )
}

export default LearnuseEffect
