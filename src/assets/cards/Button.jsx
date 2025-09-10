import React from 'react'

const Button = ({btnbox,btntext, title }) => {
  return (
    <>
    <div className={`bg-[#de043e]    flex justify-center items-center rounded-[50px] hover:scale-105 transition-transform duration-300 cursor-pointer hover:shadow-lg hover:shadow-[#f9c6c6] ${btnbox} `}>
        <p className={` text-white font-Poppins leading-[140%] tracking-[0.5px] ${btntext} `}>{title}</p>
    </div>
    </>
  )
}

export default Button