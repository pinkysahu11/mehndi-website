import React, { useState } from 'react'
import faq from '../../json/faq.json'
const QueAns = () => {
    const [open, setOpen] = useState(null);
    const toggle = (index) => {
        setOpen(open === index ? null : index)
    }

    return (

        <>
            <h1 className='text-[25px] sm:text-[30px] md:text-[50px] font-bold font-serif  leading-[120%] p-[20px] text-center bg-[#fedddd]  text-[#de043e] mt-20 sm:mt-30 md:mt-40'>FAQ</h1>
            <div className="conatiner ">
                <div className="mb-10 md:mb-20 m-[20px] mt-10 md:mt-20">
                    {faq.map((item, index) => (
                        <div key={index} className="max-w-3xl w-full border-b rounded-xl shadow-lg mx-auto  ">
                            <button onClick={() => toggle(index)} className=' w-full text-left p-5 text-[12px] sm:text-[14px] md:text-lg font-medium text-gray-800 flex justify-between items-center'>
                                {item.question}
                                <span>{open === index ? '-' : '+'}</span>
                            </button>
                            {open === index && (
                                <p className='text-gray-600 pb-4 px-5 text-[10px] sm:text-[12px] md:text-[16px]'>{item.answer}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default QueAns