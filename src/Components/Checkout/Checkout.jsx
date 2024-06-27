import React from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link } from 'react-router-dom';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import { useState } from 'react'
import test from "../../images/Home/test.jpg"

function Checkout() {
    const [phoneNumber, setPhoneNumber] = useState("");
  return (
    <div className='px-[6%] py-[2%] w-[100%]  lg:h-[auto]'>
        <div className=' flex flex-col justify-evenly sm:justify-start sm:gap-[2%]  h-[100%] w-[100%]'>
            <div className=' pl-[3%]'>
            <div className="w-[30px] h-[30px] ">
                <Link to="/cart">
                     <div className="border-[0.5px] border-[black] rounded-full w-[100%] h-[100%] hover:border-[#E79E7F] cursor-pointer">
                         <IoIosArrowRoundBack className="w-[100%] h-[100%] hover:text-[#E79E7F]" />
                     </div>
                 </Link>
                
            </div>
            <h1 className='text-[40px] md:w-[100%] font-[FahKwang] xl:text-[35px] md:text-[25px] sm:text-[20px]'>CHECKOUT</h1>
            </div> 
           <div className=' flex justify-evenly lg:flex-col'>
               <div className=' w-[55%] h-[100%] lg:w-[100%]'>
           
                
           <form  className=' bg-[white] px-[5%] py-[2%] rounded-[2px] h-[auto] w-[100%]'>
           <div className=' pb-[1%] w-[100%] '>
               <p className='font-[FahKwang] text-[20px]'>SHIPPING ADDRESS</p>

           </div>
               <div className='  flex justify-between w-[100%]'>
               <div className="flex  justify-start flex-col w-[49%]">
                  <label className="h-[30px] flex items-center">First Name </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
           
                    required
                  />
                   
       </div>
       <div className="flex justify-start flex-col w-[49%]">
                  <label className="h-[30px] flex items-center">Last Name </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    
                    required
                  />
       </div>

               </div>
               <div className=' flex justify-between w-[100%]'>
               <div className="flex  justify-start flex-col w-[49%]">
                  <label className="h-[30px] flex items-center">Email </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
           
                    required
                  />
                   
       </div>
       <div className=" w-[49%]">
                               <label className="h-[30px] flex items-center">Phone Number <span className="text-[#E79E7F]">*</span></label>
                               <div className="">
                                   <div className="">
                                       <PhoneInput
                                           className="bg-transparent border-[0.5px] border-[black] px-[2%] rounded-[2px] w-[100%] countryCode"
                                           international required
                                           countryCallingCodeEditable={false}
                                           defaultCountry="LB"
                                           value={phoneNumber}
                                           onChange={setPhoneNumber}
                                       />
                                   </div>
                               </div>
                           </div>

               </div>
              
   
               <div className="flex  justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Address </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    required
                  />
               </div>
               <div className="flex  justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Apartment </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    required
                  />
               </div>
               <div className="flex  justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">City </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    required
                  />
               </div>
               <div className="flex  justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Region </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    required
                  />
               </div>
               <div className=' flex justify-between w-[100%]'>
               <div className="flex  justify-start flex-col w-[65%]">
                  <label className="h-[30px] flex items-center">Country </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
           
                    required
                  />
                   
       </div>
       <div className="flex justify-start flex-col w-[33%]">
                  <label className="h-[30px] flex items-center">Zip Code </label>
                  <input
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    
                    required
                  />
       </div>
               </div>
               <div className="flex justify-start flex-col w-[100%%]">
                  <label className="h-[30px] flex items-center">Notes </label>
                  <input
                    type="text"
                    className="h-[100px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  
                    
                    required
                  />
       </div>
           </form>

           </div>
       <div className=' lg:w-[100%] lg:h-[auto] w-[35%]'>
           <div className=' bg-[white] px-[5%] py-[3%] rounded-[2px] h-[100%]  w-[100%]'>
           <div className='  w-[100%] '>
               <p className='font-[FahKwang] pb-[3%] text-[20px]'>CART ITEMS</p>
           </div>
           <div className='overflow-auto  scrollbar-hidden'>
            <div className='border-b-[1px]  h-[130px] border-[#bbbbbb] flex justify-between items-center'>
                <div className='  flex '>
                    <div  className=' w-[80px] h-[100px]'>
                    <img src={test}  className='h-[100%] w-[100%] object-contain' alt=''></img>
                    </div>
                   
                    <div className=' flex justify-center flex-col '>
                    <p>NAME</p>
                    <p>SIZE</p>

                </div>
                </div>
               
                <div className=''>
                    <p className='font-[600]'> x1</p>

                </div>
                <div>
                    <p className='font-[600]'>80 USD</p>
                </div>



            </div>
            
            <div className='border-b-[1px]  h-[130px] border-[#bbbbbb] flex justify-between items-center'>
                <div className='  flex '>
                    <div  className=' w-[80px] h-[100px]'>
                    <img src={test}  className='h-[100%] w-[100%] object-contain' alt=''></img>
                    </div>
                   
                    <div className=' flex justify-center flex-col '>
                    <p>NAME</p>
                    <p>SIZE</p>

                </div>
                </div>
               
                <div className=''>
                    <p className='font-[600]'> x1</p>

                </div>
                <div>
                    <p className='font-[600]'>80 USD</p>
                </div>



            </div>
            <div className='border-b-[1px] h-[130px] border-[#bbbbbb] flex justify-between items-center'>
                <div className='  flex '>
                    <div  className=' w-[80px] h-[100px]'>
                    <img src={test}  className='h-[100%] w-[100%] object-contain' alt=''></img>
                    </div>
                   
                    <div className=' flex justify-center flex-col '>
                    <p>NAME</p>
                    <p>SIZE</p>

                </div>
                </div>
               
                <div className=''>
                    <p className='font-[600]'> x1</p>

                </div>
                <div>
                    <p className='font-[600]'>80 USD</p>
                </div>



            </div>


           </div>

           <div className='w-[100%] h-[150px] lg:h-[auto] '>
              <div className=' flex justify-between items-center h-[50px]'>
                <p className='text-[15px]'>SUBTOTAL</p>
                <p className='font-[600]'>180 USD</p>

              </div>
              <div className=' flex justify-between items-center h-[50px]'>
                <p  className='text-[15px]'>SHIPPING FEE</p>
                <p className='font-[600]'>8 USD</p>

              </div>
              <div className=' border-t-[1px] border-[#bbbbbb] flex justify-between items-center h-[50px]'>
                <div className=' flex justify-between items-center w-[150px]'>
                <p  className='text-[15px]'>TOTAL</p>
                <div className=' w-[90px] '>
                <img src='https://www.netcommercepay.com/logo/NCseal_M.gif'></img>

                </div>
                </div>
                
                <p className='font-[600]'>188 USD</p>

              </div>
              <div className=' w-[100%] h-[80px] flex justify-between items-end'>
              <button className='w-[48%] h-[50px] bg-[#676f98] text-white text-[1vw] xl:text-[15px] cursor-not-allowed'>ONLINE PAYMENT</button>
              <button className='w-[48%] h-[50px] bg-[#676f98] text-white text-[1vw] xl:text-[15px] cursor-not-allowed'>CASH ON DELIVERY</button>
              </div>
           </div>

           </div>
          

       </div>
            </div> 
        </div>

    </div>
  )
}

export default Checkout