import React from 'react'
import Button from '../../assets/cards/Button'
// import Header from '../../Common/Header'

const HeroSection = () => {
  return (
    <>
      <div className='w-full h-screen relative '>
        <img className='w-full h-full object-cover' src="src/assets/Banner.png" alt=" banner" />
        {/* <div className='absolute top-0 left-0 w-full z-20'> <Header /> </div>   */}
        <div className="container absolute flex justify-end inset-0 h-full ">
          <div className="flex flex-col items-center  max-w-[200px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] xl:max-w-[600px] w-full gap-2 md:gap-4 mb-[30px] mt-auto sm:my-auto  ">
            <h1 className=' dancing-script text-[20px] sm:text-[30px] md:text-[40px] xl:text-[60px] font-normal  tracking-normal leading-[120%]'>Creative Mehndi Designs</h1>
            <h1 className='text-[16px]  md:text-[30px] font-serif font-medium uppercase'>just for you !</h1>
            <Button title={'view Survices'} btntext={"text-[10px] sm:text-[14px] md:text-[16px]"} btnbox={"w-full p-1 sm:p-2 md:p-3 max-w-[120px] sm:max-w-[150px] "} />
          </div>
        </div>
      </div>
    </>
  )
}

export default HeroSection