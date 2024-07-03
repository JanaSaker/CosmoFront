import React from 'react'
import DashboardMenu from './DashboardMenu'

function OrdersHistory() {
  return (
    <div className='  p-[2%] h-[100vh] font-[FrutigerLTCom-Roman]'>
    <h1 className='text-[40px] font-[FahKwang] md:text-[25px] md:py-[5%] pb-[2%]'>MY PROFILE</h1>
   <div className=' flex  gap-[2%] items-start '>
      <DashboardMenu/>
       
       <div className=' bg-white px-[2%] w-[70%] pb-[2%]'>
       <div className=' flex gap-[1%]  flex-col'>
          <p className=' h-[40px] flex items-end'> <strong>Edit Your Profile</strong></p>
          <div className="flex gap-[2%] w-[100%]">
             <div className="flex justify-start flex-col w-[40%]">
               <label className="h-[30px] flex items-center">
                 First Name{" "}
               </label>
               <input
               
                 type="text"
                 className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                 required
               />
             </div>
             <div className="flex justify-start flex-col w-[40%]">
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
             <div className="flex justify-start flex-col w-[40%]">
               <label className="h-[30px] flex items-center">Email </label>
               <input
                
                 type="email"
                 className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                 required
               />
             </div>
            
           </div>
          
           <div className=' w-[95%] h-[100px] flex justify-end items-end'>
           <div className=' flex w-[150px] bg-[#E79E7F] text-white hover:bg-[#f3b194] cursor-pointer h-[30px] justify-evenly items-center'>
     
            <button className='  h-[30px] '> Save Changes</button>
            </div>

           </div>
          
       </div>
       </div>

   </div>

</div>
  )
}

export default OrdersHistory