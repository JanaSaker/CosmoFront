import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='bg-[#082252] border-[white] border-[1px] lg:w-[100%] font-[FahKwang] text-white flex justify-evenly flex-row lg:flex-col '>
        <div className=' w-[65%] lg:w-[100%] xl:w-[100%]  flex justify-center xl:justify-evenly   gap-[2%] items-start lg:flex-col'>
            <div className=' w-[20%] lg:px-[4%] lg:w-[100%] xl:w-[30%] flex justify-evenly items-start lg:flex-col'>
                <div className='border-r-[2px] lg:border-b-[1px] p-[5%] sm:h-[50px] lg:px-[0%] lg:w-[100%]  border-[white]  h-[20vh] xl:h-[25vh] lg:h-[5px] lg:border-r-[#131e32]'>
                    <p className='lg:w-[100%] text-[#E79E7F]'>About Us & More</p>
                </div>
                <div className=' pl-[2%] pt-[5%] lg:p-[2%] lg:w-[100%] sm:py-[5%] lg:px-[0%]  flex justify-center items-start flex-col'>
                    <Link to="/about-us" className='lg:w-[100%] hover:font-[900]'>About Us</Link>
                    <Link to="/contact-us" className='lg:w-[100%] hover:font-[900]'>Contact Us</Link>

                </div>

            </div>
            <div className=' w-[30%] lg:px-[4%] lg:w-[100%] flex justify-evenly items-start lg:flex-col'>
                <div className='border-r-[2px] lg:w-[100%] p-[4%] sm:h-[50px] lg:px-[0%] lg:border-b-[1px]  border-[white] h-[20vh] xl:h-[25vh] lg:h-[5px] lg:border-r-[#131e32]'>
                    <p className='text-[#E79E7F]'>Customer Care</p>
                </div>
                <div className='flex pl-[2%] lg:p-[2%] lg:px-[0%] sm:py-[5%] pt-[4%] justify-start items-start flex-col'>
                <Link className='hover:font-[900]' >Shipping Policy</Link>
                    <Link className='hover:font-[900]' >Size Chart</Link>
                    <Link className='hover:font-[900]' >Payment Policy</Link>
                    <Link className='hover:font-[900]' >Exchange and Return Policy</Link>
                    <Link className='hover:font-[900]' >Privacy Policy</Link>
                    <Link className='hover:font-[900]' >Terms & Conditions</Link>
                    <Link className='hover:font-[900]' >FAQ</Link>

                </div>

            </div>
            <div className=' w-[20%] lg:px-[4%] lg:w-[100%]  xl:w-[30%] flex justify-evenly items-start lg:flex-col'>
                <div className='border-r-[2px] lg:w-[100%] sm:h-[50px]  lg:px-[0%] p-[5%] lg:border-b-[1px] border-[white]  h-[20vh] xl:h-[25vh] lg:h-[5px] lg:border-r-[#131e32]'>
                    <p className='text-[#E79E7F]'>Follow Us</p>
                </div>
                <div className=' pl-[2%] pt-[5%]  lg:px-[0%] lg:p-[2%] sm:py-[5%] flex justify-center items-start flex-col'>
                    <Link className='hover:font-[900]'>Facebook</Link>
                    <Link className='hover:font-[900]'>Instagram</Link>
                    <Link className='hover:font-[900]'>YouTube</Link> 
 
                </div>

            </div>

        </div>
        <div className='flex justify-start gap-[35%] lg:w-[100%] lg:px-[4%] items-start flex-col w-[35%] pl-[3%] xl:p-[1%]  pt-[1%]'>
        <div className='w-[100%] flex flex-col  '>
            <p className='pb-[1%] '>Subscribe now & Stay up to date with our latest news!</p>
           
                <form className='flex w-[100%] gap-[1%] lg:pb-[5%] md:pb-[10%]'>
                    <input className='w-[15vw] lg:w-[40%] md:w-[50%] xl:w-[20vw] sm:w-[80%]  bg-[#a1a5ad]  rounded-[15px] h-[25px] flex justify-center items-center '></input>
                    <button className=' w-[4vw] xl:w-[5vw] lg:w-[10%] md:w-[20%]  border-[1px] border-[black] text-[black]  bg-[#ef997b] p-[1%] rounded-[15px] h-[25px] flex justify-center items-center'>Send</button>
                </form>

           
            </div>
            <div className='sm:text-[12px] text-[12px] lg:pb-[2%]'>
                <p>Copyright © 2024 Cosmo. All rights reserved</p>
            </div>

        </div>

    </div>
  )
}

export default Footer