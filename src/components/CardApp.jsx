import React, { useEffect, useState } from 'react'

const CardApp = () => {
    const [input,setInput] = useState("");
    


useEffect(() => {

},[input])





function alerName() {
   return alert(`halo anda menyapa ${input} `);
}

  return (
    <div className='w-screen h-screen flex items-center justify-center flex-col border rounded-md'>
            <div className='border border-black rounded-md flex flex-col items-center gap-5 mb-8'>
                <h1 className='text-4xl text-gray-500 font-bold mb-20'>sapaan realtime</h1>

                <div className='flex items-center gap-5 mb-8'>
                    <input className='w-65 border border-gray-500 rounded-md py-2 px-2 text-gray-500'
                    type="text" placeholder='Tulisnamamu...'
                    onChange={(e) => setInput(e.target.value)}/>
                    <button className='border border-gray-500 rounded-md py-2 px-3' onClick={alerName}>sapa</button>
                </div>
             <p className='text-xl text-gray-500 mb-10'>Halo , {input !== "" ?  input:"--- "}!!</p>
            <p className="text-sm text-gray-400 mt-6">*perhatikan judul dan tab console anda saat mengetik</p>

            </div>
         
    </div>
  )
}

export default CardApp