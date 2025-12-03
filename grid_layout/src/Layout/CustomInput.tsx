import React, { useState } from 'react'


interface inputNumberProps {
    one: number | null,
    two: number | null,
    three: number | null,
    four: number | null,
    five: number | null,
    six : number | null,
    seven : number | null,
    eight: number | null,
    nine: number | null
}
export default function CustomInput() {
    
    const [valueData, setvalueData] = useState<inputNumberProps>({
        one: null,
        two: null,
        three: null,
        four: null,
        five: null,
        six : null,
        seven : null,
        eight: null,
        nine: null
    })

    
    

    const handleClick = (name: string, value: number | null) => {
        console.log("name", name);
        console.log("value", value);
        setvalueData((prev)=> ({
            ...prev,
            [name]: value
        }))
    }

    const handleClear = () => {
        setvalueData({
            one: null,
        two: null,
        three: null,
        four: null,
        five: null,
        six : null,
        seven : null,
        eight: null,
        nine: null
        })
    }

  return (
    <div>
        <div className="first-block">

        <button className='custom-input' onClick={()=> handleClick('one', 1)}>{valueData?.one}</button>
        <button className='custom-input' onClick={()=> handleClick('two', 2)}>{valueData?.two}</button>
        <button className='custom-input' onClick={()=> handleClick('three', 3)}>{valueData?.three}</button>
     

        </div>

         <div className="first-block">
<button className='custom-input' onClick={()=> handleClick('four', 4)}>{valueData?.four}</button>
        <button className='custom-input' onClick={()=> handleClick('five', 5)}>{valueData?.five}</button>
        <button className='custom-input' onClick={()=> handleClick('six', 6)}>{valueData?.six}</button>

         </div>
          <div className="first-block">
<button className='custom-input' onClick={()=> handleClick('seven', 7)}>{valueData?.seven}</button>
        <button className='custom-input' onClick={()=> handleClick('eight', 8)}>{valueData?.eight}</button>
        <button className='custom-input' onClick={()=> handleClick('nine', 9)}>{valueData?.nine}</button>
            </div>
        <button className='clear' onClick={handleClear}>Clear</button>
    </div>
  )
}
