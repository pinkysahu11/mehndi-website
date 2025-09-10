import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);


  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm  z-40 md:hidden"></div>
      )}

      <div className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300  ${scrolling ? 'bg-white shadow-md' : ''}`}>
        {/* <div className="  shadow-lg"> */}
        <div className="container">
          <div className="flex justify-between p-2  ">
            <div className=" flex gap-2 items-center">
              <img className='max-w-[40px] sm:max-w-[70px] md:max-w-[60px] lg:max-w-[80px] w-full' src="src/assets/icons/pink_lotus.png" alt="lotus" />
              <img className='max-w-[150px] h-[30px] sm:max-w-[300px] w-full sm:h-[40px]' src="src/assets/font_logo1.png" alt="" />
            </div>
            <div className='flex items-center '>

              <button onClick={toggleMenu} className='z-50 md:hidden'>
                <img className='h-[20px] w-[20px] sm:h-[30px] sm:w-[30px] md:hidden'
                  src={isOpen ? "src/assets/icons/close.png " : "src/assets/icons/menu2.svg"
                  } alt="menu" />
              </button>
              <div className='hidden md:block '>
                <ul className='navfont  flex gap-5 lg:gap-8 xl:gap-10 text-[16px] lg:text-[18px] xl:text-[20px] font-medium  leading-[120%] tracking-normal  '>

                  <Link to={'/'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Home</li>
                  </Link>

                  <Link to={'/About'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>About</li>
                  </Link>

                  <Link to={'/survice'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Services</li>
                  </Link>

                  <Link to={'/chooseUs'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Why Us</li>
                  </Link>

                  <Link to={'/faq'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>FAQ</li>
                  </Link>

                  <Link to={'/gallery'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Gallery</li>
                  </Link>

                  <Link to={'/contact'}>
                    <li className='hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Contact</li>
                  </Link>

                </ul>
              </div>
            </div>
          </div>
        </div>
        {isOpen && (
          <div className='bg-red-200  pb-6  z-60 top-14 sm:top-22 right-0 absolute max-h-[80vh] overflow-y-auto rounded-md shadow-md md:hidden'>
            <ul className='navfont flex flex-col gap-5 lg:gap-8 xl:gap-10 text-[16px] sm:text-[18px]l font-medium  leading-[120%] tracking-normal mx-10  '>
              <Link to={'/'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'> Home</Link>
              <Link to={'/About'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'> About</Link>
              <Link to={'/survice'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Services</Link>
              <Link to={'/chooseUs'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'> Why Us</Link>
              <Link to={'/faq'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>FAQ</Link>
              <Link to={'/gallery'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Gallery</Link>
              <Link to={'/contact'} onClick={handleClose} className='bg-[#de043e] rounded-[50px] px-6 py-1 hover:text-[#de043e] hover:scale-105 transition-transform duration-300 cursor-pointer'>Contact</Link>
            </ul>
          </div>
        )}
      </div>
      {/* </div> */}
    </>
  )
}
export default Header









