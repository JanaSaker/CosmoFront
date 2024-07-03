import React, { useState } from 'react'

import PhoneInput from "react-phone-number-input";
import DashboardMenu from './DashboardMenu';
function PersonalInformation() {
    const [gender, setGender] = useState(""); 
  return (
    <div className='  p-[2%] h-[100vh] font-[FrutigerLTCom-Roman]'>
         <h1 className='text-[40px] font-[FahKwang] md:text-[25px] md:py-[5%] pb-[2%]'>MY PROFILE</h1>
        <div className=' flex  gap-[2%] items-start lg:flex-col '>
           <DashboardMenu/>
            
            <div className=' bg-white lg:w-[100%] px-[2%] w-[70%] pb-[2%] '>
            <div className=' flex gap-[1%]  flex-col'>
               <p className=' h-[40px] flex items-end'> <strong>Edit Your Profile</strong></p>
               <div className="flex gap-[2%] w-[100%]">
                  <div className="flex justify-start flex-col w-[40%] xl:w-[50%]">
                    <label className="h-[30px] flex items-center">
                      First Name{" "}
                    </label>
                    <input
                    
                      type="text"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                  <div className="flex justify-start flex-col w-[40%] xl:w-[50%]">
                    <label className="h-[30px] flex items-center">
                      Last Name{" "}
                    </label>
                    <input
                      
                      type="text"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-[2%] w-[100%]">
                  <div className="flex justify-start flex-col w-[40%] xl:w-[50%]">
                    <label className="h-[30px] flex items-center">Email </label>
                    <input
                     
                      type="email"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                  <div className="w-[40%] xl:w-[50%]">
                    <label className="h-[30px] flex items-center">
                      Phone Number
                    </label>
                    <div className="">
                      <div className="">
                        <PhoneInput
                          className="bg-transparent border-[0.5px] border-[black] px-[2%] rounded-[2px] w-[100%] countryCode"
                          international
                          required
                          countryCallingCodeEditable={false}
                          defaultCountry="LB"
                          
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" md:w-[100%]">
                    <p className="h-[30px] flex items-center">Gender</p>
                    <div className="dropdown-container w-[40%] md:w-[100%] xl:w-[50%]">
                            <select
                            className="h-[4.5vh] p-[2%] 2xl:py-[0%] lg:px-[1%] border-[0.5px] border-[black] rounded-[2px] custom-select cursor-pointer text-[0.8vw] xl:text-[15px] px-[2%]"
                            value={gender} required
                            onChange={(e) => setGender(e.target.value)}
                        >
                            <option value="">Select Gender</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                        </select>
                     </div>
                </div>
                <div className=' w-[95%] h-[100px] flex justify-end items-end'>
                <div className=' flex w-[150px] hover:bg-[#2f4672] bg-[#676f98] hover:text-[#E79E7F] text-white cursor-pointer h-[30px] justify-evenly items-center'>
          
                 <button className='  h-[30px] '> Save Changes</button>
                 </div>

                </div>
               
            </div>
            </div>

        </div>

    </div>
  )
}

export default PersonalInformation