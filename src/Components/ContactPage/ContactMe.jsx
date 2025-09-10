import React, { useEffect, useState } from 'react'

const ContactMe = () => {
    const [formData, setFormData] = useState({ name: '', email: '', number: '', message: '' });

    //input chnge handle
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    useEffect(() => {
        console.log('Current value', formData);

    }, [formData]);

    // submit btn handle krne ke liye 
    const handleSubmit = (e) => {
        e.preventDefault(); // reload rokne k liye 
        console.log('form submitted ');
        console.log(formData); // enter value show krega
    };



    return (
        <>
            <h1 className=' text-[25px] sm:text-[30px] md:text-[40px]  font-bold font-serif  leading-[120%] p-[20px] text-center bg-[#fedddd]  text-[#de043e] mt-20 sm:mt-30 md:mt-40 '>Contact Us </h1>

            <div className="container ">

                <div className="flex flex-col md:flex-row gap-6  my-10 md:my-20">

                    <div className="w-full h-[500px] border-2 border-[#de043e] rounded-xl overflow-hidden shadow-lg">
                        <iframe
                            title="Our Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55199.377359262005!2d74.15601860991761!3d30.152528585278045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3917a79154f86721%3A0x4ce09ae52bb2fd93!2sAbohar%2C%20Punjab!5e0!3m2!1sen!2sin!4v1753878460371!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                    <div className=" w-full border-2 border-[#de043e] p-4 sm:p-7  rounded-[10px]">

                        <form className="space-y-4" onSubmit={handleSubmit}>

                            <div>
                                <label className='' >Name</label>
                                <input
                                    type="text"
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder='Enter Your Name'
                                    className=' text-[12px] sm:text-[14px] px-4 py-2 border w-full rounded-[2px] mt-1 focus:outline-none focus:ring-1 focus:ring-[#de043e]' />
                            </div>

                            <div>
                                <label className=''>Email</label>
                                <input type="email"
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder='Enter Your Email'
                                    className='  text-[12px] sm:text-[14px] px-4 py-2 border w-full rounded-[2px] mt-1 focus:outline-none focus:ring-1 focus:ring-[#de043e]' />
                            </div>

                            <div>
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name='number'
                                    onChange={handleChange}
                                    value={formData.number}
                                    placeholder='Enter Your Mobile Number'
                                    className=' text-[12px] sm:text-[14px] px-4 py-2 border w-full rounded-[2px] mt-1 focus:outline-none focus:ring-1 focus:ring-[#de043e]' />
                            </div>

                            <div>
                                <label className='' >message</label>
                                <textarea
                                    name="message"
                                    onChange={handleChange}
                                    value={formData.message}
                                    placeholder='Your Message ...'
                                    className='  text-[12px] sm:text-[14px] h-[100px] px-4 py-2 border w-full rounded-[2px] mt-1 focus:outline-none focus:ring-1 focus:ring-[#de043e]'>
                                </textarea>
                            </div>

                            <button type='submit'
                                className='bg-[#de043e]  text-[12px] sm:text-[16px] px-6 py-2 text-white rounded-md  hover:bg-green-700 cursor-pointer scale-105  transition-colors duration-300'>
                                Send 
                            </button>
                        </form>
                    </div>
                </div >
            </div>
        </>
    )
}

export default ContactMe





