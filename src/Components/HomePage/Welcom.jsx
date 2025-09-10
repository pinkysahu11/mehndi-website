import React from 'react'
import homedata from '../../json/homedata.json'
import Button from '../../assets/cards/Button'

const Welcom = () => {
    return (
        <>

            {/* <div className=' '> */}
            <div className="bg-[#fedddd] py-10 mt-20">
                <div className="container">

                <h1 className=' text-[18px] sm:text-[20px] md:text-[30px] lg:text-[40px] xl:text-[50px] leading-[120%] tracking-normal font-bold text-center mb-[40px]'>Welcome to <span className='text-[#de043e]'>Unique Mehndi Designs</span> - Where Art Meets Tradition</h1>
                <p className='text-[12px] sm:text-[16px] md:text-[18px] font-Poppins font-normal tracking-[0.5px] leading-[140%px]  text-justify'>Hello and welcome! I'm <span className='font-bold'>Pinky sahu</span> a professional Mehndi artist with a deep love for the intricate beauty and cultural richness of henna designs. At <span className='font-bold'>Unique Mehndi Designs</span>, I aim to bring your ideas to life through elegant, personalized mehndi artwork for all occasions — from bridal ceremonies to festive celebrations.</p>
            </div>
            </div>

            <div className="container ">
                <div className=" pb-10 md:pb-20">
                    <div className=" grid grid-cols-2 sm:grid sm:grid-cols-4 gap-5 my-10 ">
                        {homedata.mehndiImg.slice(0, 4).map((item, index) => (
                            <div className=" max-w-[400px] w-full h-[200px] md:h-[280px] lg:h-[350px] xl:h-[400px] bg-[#fedddd] p-2  rounded-[5px]">
                                <img className='h-full object-cover w-full rounded-[5px] hover:scale-105 transition-transform duration-300 cursor-pointer' src={item.img} alt="" />
                            </div>
                        ))}
                    </div>
                    <div className='flex justify-center'>
                        <Button title={'Explor More'} btntext={'font-bold text-[10px] sm:text-[14px] md:text-[16px]'} btnbox={"w-full p-1 sm:p-2 md:p-3 max-w-[120px] sm:max-w-[150px] "} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Welcom

//  {
//             "img":"src/assets/images/welcome5.webp"
//         },
//           {
//             "img":"src/assets/images/welcome6.webp"
//         },
//           {
//             "img":"src/assets/images/welcome7.webp"
//         }