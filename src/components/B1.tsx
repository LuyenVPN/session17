import React, { useState } from 'react'

export default function B1() {
    const [name,setName]= useState("Dang Van Luyen")
  return (
    <div>
      <p>Ho va ten: {name}</p>
    </div>
  )
}
