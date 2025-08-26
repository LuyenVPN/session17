import React, { useState } from 'react'

export default function B3() {
    const [_color, setColor] = useState("black")
    const handleClick=()=>{
        setColor((color)=>(color=== "black"? "red": "black"))
    }
  return (
    <div>
      <h1 style={{ color: _color }}>Tieu de van ban</h1>
      <button onClick={handleClick}>Thay doi mau</button>
    </div>
  )
}
