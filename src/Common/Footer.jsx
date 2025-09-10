import React from 'react'
import common from '../json/common.json'
const Footer = () => {
  return (
    <>
      <div className="bg-[#f9c6c6]">
        <div className="container ">
          <div className=" py-10 sm:py-20 grid grid-cols-1 sm:grid sm:grid-cols-3 sm:gap-10 md:gap-6 xl:gap-10 lg:gap-20  ">
            {/* 1 */}

            <div className="p-5 w-fit sm:w-full mx-auto text-left">
              <h2 className='text-[16px] sm:text-[14px] md:text-[20px] font-medium font-Poppins uppercase leading-[120%] tracking-[0.5px] mb-[20px] md:mb-[30px] '>Additional links</h2>
              <div className=' text-[12px] md:text-[16px]  font-proxima leading-[120%] tracking-normal font-medium flex flex-col gap-[8px] md:gap-[16px]'>
                <p>Learn about black henna</p>
                <p>Read more testimonials</p>
                <p>How do I take care of my henna?</p>
              </div>
            </div>

            {/* 2 */}

            <div className=" px-5 pb-5 mt-5 sm:mt-0">
              <div className='flex flex-col items-center  relative '>
                <img className='max-w-[80px] w-full ' src="src/assets/icons/pink_lotus.png" alt="lotus" />
                <img className='max-w-[150px] h-[30px] md:max-w-[180px] md:h-[40px]  w-full  absolute top-16' src="src/assets/font_logo1.png" alt="" />
              </div>
              <div className=" flex gap-2 justify-center mt-[30px] md:mt-[40px]">
                {common.socialicon.map((item, index) => (
                  <div className="">
                    <img className='h-[20px] w-[20px] md:h-[30px] md:w-[30px]   rounded-full hover:bg-[#de043e] hover:scale-110 transition-transform duration-300 cursor-pointer' src={item.icons} alt="" />
                  </div>
                ))}
              </div>
            </div>

            {/* 3 */}
            <div className="  p-5 w-fit sm:w-full mx-auto mt-[20px] sm:mt-0">
              <h2 className='text-[16px] sm:text-[14px] md:text-[20px] font-medium font-Poppins uppercase leading-[120%] tracking-[0.5px]  mb-[20px] md:mb-[30px]'>Quick Contact</h2>
              <div className='flex  flex-col gap-3'>
                {common.contactdata.map((item, index) => (
                  <div className=" flex gap-2 ">
                    <img className=' h-[12px] w-[12px] md:h-[20px] md:w-[20px]  hover:scale-110 transition-transform duration-300 cursor-pointer' src={item.img} alt="" />
                    <p className='text-[12px] md:text-[16px]  font-proxima leading-[120%] tracking-normal font-medium flex flex-col gap-[16px]'> {item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            

          </div>
        </div>
      </div>
    </>
  )
}

export default Footer


//  main dev
//   < div className = "grid grid-cols-3" >
//             <div className="flex ">
//               1
//               <div className=" text-white border border-white max-w-[500px] w-full">
//                 <h2>Additional links</h2>
//                 <div>
//                   <p>Learn about black henna</p>
//                   <p>Read more testimonials</p>
//                   <p>How do I take care of my henna?</p>
//                 </div>
//               </div>
//               2
//               <div className="border max-w-[500px] w-full">
//                 <div>
//                   <img className='max-w-[40px] sm:max-w-[80px] w-full' src="src/assets/icons/pink_lotus.png" alt="lotus" />
//                   <img className='max-w-[200px] h-[30px] sm:max-w-[300px] w-full sm:h-[40px]' src="src/assets/font_logo1.png" alt="" />
//                 </div>
//                 <div className=" flex gap-2">

//                 </div>

//                 <div className="">

//                 </div>
//               </div>

//             </div>
//             <div className="border max-w-[500px] w-full">
//               <h1>Quick Contact</h1>
//               {common.contactdata.map((item, index) => (
//                 <div className=" flex gap-2 border space-y-2">
//                   <img className='h-[40px] w-[40px]' src={item.img} alt="" />
//                   <p>{item.text}</p>
//                 </div>
//               ))}

//             </div>
//           </div >