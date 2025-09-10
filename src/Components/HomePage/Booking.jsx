import React from 'react'
import Button from '../../assets/cards/Button'

import { Link } from 'react-router-dom'
import common from '../../json/common.json'


const Booking = () => {
    return (
        <>
            <div className="bg-[#fedddd] py-10 mb-10">
                <div className="container">
                    <div className="mb-5">
                        <h1 className='text-[18px] sm:text-[25px] md:text-[35px]  xl:text-[50px] leading-[120%] tracking-normal font-bold text-center mb-5 sm:mb-10 md:mb-[40px]'>Book Your Appointment </h1>
                        <p className='text-[12px] sm:text-[16px] md:text-[18px] font-Poppins font-normal tracking-[0.5px] leading-[140%] text-center'>Ready to add a touch of beauty and tradition to your event? Contact me today through the booking section or reach out via social media: </p>

                    </div>
                    <div className=" flex gap-2 justify-center mt-[30px] md:mt-[40px]">
                        {common.socialicon.map((item, index) => (
                            <div key={index} className=" mb-5">
                                <img className='h-[20px] w-[20px] md:h-[30px] md:w-[30px]   rounded-full hover:bg-[#de043e] hover:scale-110 transition-transform duration-300 cursor-pointer' src={item.icons} alt="" />
                            </div>
                        ))}
                    </div>
                    <Link to={'/contact'}>
                        <div className='flex justify-center'>
                            <Button title={'Contact Us'} btntext={'font-bold text-[10px] sm:text-[14px] md:text-[16px]'} btnbox={"w-full p-1 sm:p-2 md:p-3 max-w-[120px] sm:max-w-[150px] "} />
                        </div>
                    </Link>
                    <p className='text-[12px] md:text-[16px] font-normal font-Poppins leading-[120%] tracking-normal text-center my-[10px]'>Let's create something beautiful together — one stroke at a time.</p>
                </div>
                
            </div>
        </>
    )
}

export default Booking