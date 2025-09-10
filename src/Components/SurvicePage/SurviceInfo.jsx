// import React from 'react'

// const SurviceInfo = () => {
//   return (
//     <>
//     <div className='mt-40'>SurviceInfo</div>
    
//     </>

// )
// }

// export default SurviceInfo

import React, { useState } from 'react';

const SurviceInfo = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleBox = () => {
    setIsOpen(!isOpen); // Toggle between true and false
  };

  return (
    <>
    <div className="mt-40">

   
    <div className="p-4 ">
      <button
        onClick={toggleBox}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        {isOpen ? 'Close' : 'Open'} Box
      </button>

      {isOpen && (
        <div className="mt-4 p-4 border rounded shadow bg-gray-100">
          🎉 This content is now visible!
        </div>
      )}
    </div>
     </div>
    </>
  );
};

export default SurviceInfo;

{/*               
              <div className="">
                <button className="" onClick={toggleMenu}>
                  {isopen ? (<img className='h-[30px] w-[30px] sm:h-[44px] sm:w-[44px] md:hidden' src="src/assets/icons/close.png" alt="" />) : (<img className='h-[30px] w-[30px] sm:h-[44px] sm:w-[44px] md:hidden' src="src/assets/icons/menu2.svg" alt="" />)}
                </button>
                {isopen && (
                  <div className='bg-red-200 px-10 border z-50'>
                    <ul className='navfont flex flex-col gap-5 lg:gap-8 xl:gap-10 text-[16px] lg:text-[18px] xl:text-[20px] font-medium  leading-[120%] tracking-normal  '>
                      <Link to={'/'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Home</li></Link>
                      <Link to={'/About'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>About</li></Link>
                      <Link to={'/survice'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Services</li></Link>
                      <Link to={'/chooseUs'}>  <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Why Us</li></Link>
                      <Link to={'/faq'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>FAQ</li></Link>
                      <Link to={'/'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Gallery</li></Link>
                      <Link to={'/contact'}><li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Contact</li></Link>
                    </ul>
                  </div>
                )}
              </div> */}
