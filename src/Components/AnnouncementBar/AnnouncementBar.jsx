import React from 'react';
import diamond from "../../images/AboutUs/diamond.png";

function AnnouncementBar() {
  const items = Array.from({ length: 200 }, (_, index) => index + 1);

  return (
    <div className='bg-red h-[50px] bg-[#E79E7F] flex overflow-hidden'>
      <div className=' h-full flex slide justify-evenly '>
        {items.map((item) => (
          <React.Fragment  key={item}>
           <div className=" w-[500px] flex justify-center items-center">
           <img className=' w-[20px]' src={diamond} alt="diamond" />
            <p className='text-[16px] font-[FahKwang] w-[500px] text-center'>Use Promo Code Summer 15 for 15% Off Your Order</p>

           </div>
              
        
           
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default AnnouncementBar;
