import React from 'react'
import { LuPhone } from "react-icons/lu";
import { AiOutlineMail } from "react-icons/ai";

function ContactUs() {
  return (
    <div className='w-[100%] h-[80vh] px-[5%] lg:h-[auto] lg:py-[2%] pt-[2%] font-[FrutigerLTCom-Roman]'>
     <h1 className='text-[50px] font-[FahKwang] px-[2%] lg:text-[40px] md:text-[25px]'>CONTACT US</h1>
      <div className=' mt-[2%] flex px-[2%] h-[350px] lg:flex-wrap justify-between gap-[2%] '>
      
        <div className=' w-[55%] h-[10%] lg:w-[100%]   '>
        
          <div className='p-[4%] rounded-[5px] bg-white  h-[180px] lg:h-[150px] lg:justify-center gap-[4%] w-[100%] flex flex-col justify-between'>
            <div className=' flex gap-[1%] items-center'>
              <div className=' flex justify-center bg-[#676F98] text-white rounded-full items-center w-[35px] h-[35px] '>
                <LuPhone className='w-[30px] h-[20px]  ' />
              </div>
          
            <p className='font-[FahKwang] font-[800]'>Call To Us</p>
            </div>
            <p>You can contact us on</p>
            <p>Phone: <a href="tel:+96171660774" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>+961 71 660 774</a></p>

          </div>
        </div>
        <div className='  w-[55%] h-[10%] lg:w-[100%] '>
       
          <div className='p-[4%] rounded-[5px] bg-white h-[180px] lg:h-[150px] lg:justify-center gap-[4%] w-[100%] flex flex-col justify-between'>
            <div className=' flex gap-[1%] items-center'>
              <div className=' flex justify-center bg-[#676F98] text-white rounded-full items-center w-[35px] h-[35px] '>
                <AiOutlineMail className='w-[35px] h-[20px]  ' />
              </div>
          
            <p className='font-[FahKwang] font-[800]'>Write To Us</p>
            </div>
            <p>Send us a message on</p>
            <p>Email: <a href="mailto:customercare@cosmoleb.com" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>customercare@cosmoleb.com</a></p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs