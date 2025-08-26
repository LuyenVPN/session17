import React, { useState } from 'react'

export default function B6() {
 const [form, setform] = useState<string>("")
     const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
         setform(e.target.value)
     }
   return (
     <div>
       <input type="text" value={form} onChange={handleChange}/>
     <p>So ky tu:
      {form.length}
     </p>
     </div>
   )
}