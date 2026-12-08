import React, { useState } from "react";

 const AhsanAli=()=>{
 const [color,setColor]=useState('black')
 const [one,setOne]=useState('one');
    const [two,setTwo]=useState('two');
     const [three,setThree]=useState('three');


   return(
        <>
        
         <h1>my state color is {color}</h1>
        <button type="button" onClick={()=>setColor('blue')}>Change color</button>
        <button type="button" onClick={()=>setColor('red')}>Change color</button>
        <button type="button" onClick={()=>setColor('yellow')}>Change color</button><hr></hr>
       <h1>my state value is {one}</h1>
       <h1>my state value is {two}</h1>
       <h1>my state value is {three}</h1>
       <button onClick={()=>setColor('ONE')}>One click</button>
       <button onClick={()=>setColor('TWO')}>Two click</button>
       <button onClick={()=>setColor('THREE')}>Three click</button>
       
        </>
         )
        }
export default AhsanAli;  


