import React, { useState } from 'react'

export default function B7() {
    const [value, setValue] = useState<string>("")
    const handleSetValue = (e:React.ChangeEvent<HTMLSelectElement>)=>{
         setValue(e.target.value)
    }
  return (
    <div>
      <h2>Thanh pho: {value}</h2>
      <select value={value} onChange={handleSetValue}>    
        <option value="" >Chon thanh pho</option>
        <option value="Ha Noi" >Ha Noi</option>
        <option value="Ha Nami" >Ha Nam</option>
        <option value="Ninh Binh" >Ninh Binh</option>
        <option value="Thanh Hoa" >Thanh Hoa</option>
        <option value="Nghe An" >Nghe An</option>
      </select>
    </div>
  )
}
