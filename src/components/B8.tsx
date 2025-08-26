import React, { useState } from 'react'

export default function B8() {
   const [checkbox, setcheckbox] = useState<string[]>([])
    const handleCheckBox = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target
        if (checked) {
            setcheckbox([...checkbox, value])
        } else {
            setcheckbox(checkbox.filter((e) => e !== value))
        }
    }
    return (
        <div>
            <h2>So thich: {checkbox}</h2>
            <input type="checkbox" value="Di choi  " onChange={handleCheckBox} />Di choi<br />
            <input type="checkbox" value="Code  " onChange={handleCheckBox} />Code<br />
            <input type="checkbox" value="Boi loi  " onChange={handleCheckBox} />Boi loi <br />
            <input type="checkbox" value="Nhay day  " onChange={handleCheckBox} />Nhay day <br />
        </div>
    )
}
