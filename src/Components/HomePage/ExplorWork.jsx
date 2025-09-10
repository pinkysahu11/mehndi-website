import React from 'react'
import homedata from '../../json/homedata.json'
import Button from '../../assets/cards/Button'


const ExplorWork = () => {
    return (
        <>
            <div className="bg-[#fedddd] py-10">
                <div className="container">
                <h1 className=' text-[18px] sm:text-[25px] md:text-[35px]  xl:text-[50px] leading-[120%] tracking-normal font-bold text-center mb-5 sm:mb-10 md:mb-[40px]'>Explore My Work </h1>
                <p className='text-[12px] sm:text-[16px] md:text-[18px]  font-Poppins font-normal tracking-[0.5px] leading-[140%] text-justify px-4  md:px-10'>Visit the <span className='font-bold border-b-2 hover:text-[#de043e] hover:scale-120 transition-transform duration-300 cursor-pointer'>Gallery </span>to see some of my best mehndi designs — from intricate bridal artwork to minimalist modern styles. Let the designs speak for themselves!</p>
                </div>
            </div>
            <div className="container">
                <div className="grid grid-cols-2 sm:grid sm:grid-cols-4 gap-5 my-20">
                    {homedata.mehndiImg.map((item, index) => (
                        <div className=" bg-[#fedddd] m-2 p-1 pb-4">
                            <div className=" max-w-[400px] w-full h-[200px] sm:h-[180px] md:h-[280px] lg:h-[350px] xl:h-[400px]">
                                <img className='h-full object-cover w-full rounded-[5px] hover:scale-105 transition-transform duration-300 cursor-pointer ' src={item.img1} alt="" />
                            </div>
                            <div className='flex flex-col items-center  justify-center  gap-3 mt-4'>
                                <span className='text-[12px] md:text-[14px] leading-[120%] tracking-normal font-medium font-Poppins text-center '>{item.type}</span>
                                <Button title={'Explor More'} btntext={" text-[10px]  md:text-[14px]"} btnbox={"w-full p-1 md:p-2 max-w-[120px] sm:max-w-[130px] "} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}

export default ExplorWork