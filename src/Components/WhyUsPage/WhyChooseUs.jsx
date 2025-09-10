import React from 'react'
// import whyChooseUs from '../../json/whyChooseUs.json'

const WhyChooseUs = () => {
  return (
    <>
      {/* Header  */}
      <div className=" bg-[#fedddd] mb-20 py-10 mt-40">
        <div className="container flex flex-col items-center gap-[10px]">
          <h1 className='heading text-[#de043e] '> Mehndi with Heart & Heritage </h1>
          <p className='text-[12px] sm:text-[16px] font-Poppins leading-[120%] tracking-[0.5px] font-medium'>“Hathon ka shringar sirf ek kala nahi, ek mehsoos hai — aur hum uss mehsoos ko jeetey hain.”</p>
        </div>
      </div>

      {/* main section  */}
      <div className="container">
        {/* frist section  */}
        <div className=" grid grid-cols-1  sm:grid sm:grid-cols-2 mb-20">
          <div className="">
            <img className=' w-full h-[350px] md:h-[400px] lg:h-[600px] shadow-lg rounded-md ' src="src/assets/images/bride3.jpg" alt="" />
          </div>
          {/* <div className="p-4 py-10 sm:py-15 md:py-20 xl:py-42 md:p-8  lg:p-15 xl:p-25 border w-full "> */}
          <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-15 xl:p-20">
            <h1 className="text-[20px] lg:text-[25px] xl:text-[30px] font-Poppins font-semibold leading-[120%] tracking-normal mb-5 sm:mb-10">
              Experience, Purity & Passion
            </h1>
            <p className="text-base leading-[120%] tracking-[0.5px] font-Poppins font-normal text-justify">
              From our pure, chemical-free henna to our years of expertise, every bride feels safe and special in our hands. Our passion reflects in every detail, and our commitment ensures stunning results. Trust us to bring your bridal dreams to life, one graceful design at a time.
            </p>
          </div>

        </div>
        {/* 2nd section  */}

        <div className=" grid grid-cols-1  sm:grid sm:grid-cols-2 mb-20 ">
         
          <div className="sm:order-2">
            <img className=' w-full h-[350px] md:h-[400px] lg:h-[600px] shadow-lg rounded-md' src="src/assets/images/front3.jpg" alt="" />
          </div>
           <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-15 xl:p-20 ">
            <h1 className=' text-center text-[20px]  lg:text-[25px] xl:text-[25px] font-Poppins font-semibold leading-[120%] tracking-normal mb-5 sm:mb-10'>Perfect Mehndi, Every Single Time</h1>
            <p className='text-base leading-[120%] tracking-[0.5px] font-Poppins font-normal text-justify'>We don’t just apply mehndi — we deliver consistency, precision, and perfection with every design. Whether it’s your big day or a festive celebration, we ensure your mehndi looks picture-perfect, long-lasting, and deeply vibrant, every single time." </p>
          </div>
        </div>
        {/* 3ed sectiob  */}
        <div className=" grid grid-cols-1  sm:grid sm:grid-cols-2 mb-20">
          <div className="">
            <img className=' w-full h-[350px] md:h-[400px] lg:h-[600px] shadow-lg rounded-md' src="src/assets/images/fullhand1.jpg" alt="" />
          </div>
          <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-15 xl:p-20">
            <h1 className=' text-center text-[20px]  lg:text-[25px] xl:text-[30px] font-Poppins font-semibold leading-[120%] tracking-normal mb-5 sm:mb-10'>Custom Bridal Designs</h1>
            <p className='text-base leading-[120%] tracking-[0.5px] font-Poppins font-normal text-justify'>Every bride is unique – and so is her mehndi. Hum aapke outfit, rituals, aur personality ke hisaab se tailor-made designs banate hain – from traditional Rajasthani to elegant Arabic patterns."</p>
          </div>
        </div>
        {/* 4th sectioon  */}
        <div className=" grid grid-cols-1  sm:grid sm:grid-cols-2 mb-20 ">
         
          <div className="sm:order-2">
            <img className=' w-full h-[350px] md:h-[400px] lg:h-[600px] shadow-lg rounded-md' src="src/assets/images/bride1.jpg" alt="" />
          </div>
           <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-15 xl:p-20">
            <h1 className=' text-center text-[20px]  lg:text-[25px] xl:text-[25px] font-Poppins font-semibold leading-[120%] tracking-normal mb-5 sm:mb-10'>Tradition. Precision. Perfection</h1>
            <p className='text-base leading-[120%] tracking-[0.5px] font-Poppins font-normal text-justify'>Our mehndi is where age-old tradition meets modern technique. With sharp lines, intricate details, and a perfect stain, we offer an experience that feels as flawless as it looks."</p>
          </div>
        </div>
        {/* 5th section */}
        <div className=" grid grid-cols-1  sm:grid sm:grid-cols-2 mb-20 ">
          <div className="">
            <img className=' w-full h-[350px] md:h-[400px] lg:h-[550px] shadow-lg rounded-md' src="src/assets/images/welcome1.webp" alt="" />
          </div>
          <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-15 xl:p-20">
            <h1 className=' text-center text-[20px]  lg:text-[25px] xl:text-[30px] font-Poppins font-semibold leading-[120%] tracking-normal mb-5 sm:mb-10'>Picture-Perfect Finish</h1>
            <p className='text-base leading-[120%] tracking-[0.5px] font-Poppins font-normal text-justify'>"Every stroke is crisp, clean, and picture-perfect. Your wedding album will never feel complete without stunning mehndi shots."</p>
          </div>
        </div>

      </div>
{/* <p className='text-center font-Poppins font-medium text-[#de043e] bg-green-100 leading-[140%] tracking-normal p-5 mb-20'>🌸🌿🌸🌿🌸 “Trusted by brides, chosen with love. We’re here to make your day flawless.”🌸🌿🌸🌿🌸 </p> */}

<div className="text-center py-10 px-4 bg-gray-100 mb-10 sm:mb-20">
  <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-[#de043e]">
    Discover Our Services
  </h2>
  <p className="text-gray-700 max-w-xl mx-auto mb-6 text-[16px] leading-relaxed">
    We offer professional Mehndi services designed to make your special occasions unforgettable. 
    From traditional bridal designs to trendy modern patterns, our artists bring beauty and precision to every stroke.
  </p>
  <button className="bg-[#de043e] hover:bg-green-700 text-white text-[14px] sm:text-[16px] px-6 py-2 rounded-full transition-all duration-300 scale-105">
    See Our Services
  </button>
</div>


    </>
  )
}
export default WhyChooseUs
