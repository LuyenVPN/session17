import React, { useState } from 'react'

export default function B4() {
    const [toggle, setToggle] = useState(true)
    const handleClick=()=>{
       setToggle(!toggle)
    }
  return (
    <div>
      <button onClick={handleClick} >{toggle?"An":"Hien"}</button>
      <p>{toggle?"":"Tieu de van ban"}</p>
    </div>
  )
}
