import React from 'react'

function ShippingPolicy() {
  return (
    <div className='w-[100%] px-[5%] h-[auto] lg:py-[2%] pt-[2%] md:pt-[5%] font-[FrutigerLTCom-Roman]'>
      <div className=' px-[2%]'>
        <h1 className='text-[40px] font-[FahKwang]  lg:text-[40px] md:text-[23px]'>SHIPPING & DELIVERY</h1>
          <div className=' text-[16px] h-[auto] '>
            <p>We ship worldwide</p>
            <p>Our shipping methods through <strong>The Net</strong> are fast and easy</p>
               <div className='border-[1px] flex mt-[1%] border-[#d0d0d0] w-[100%] h-[150px] md:mt-[5%]'>
                <div className=' w-[33.33%] md:text-[13px] flex justify-evenly flex-col  '>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0]  flex justify-start items-center h-[40px]'><strong>Shipment Method</strong></p>
                  <p className=' flex  px-[3%] justify-start items-center h-[40px]'>Lebanon - The Net</p>
                  <p className=' flex  px-[3%] justify-start items-center h-[40px]'>International - The Net (Sky Net)</p>

                </div>
                <div className=' w-[33.33%] flex justify-evenly flex-col md:text-[13px] border-x-[1px] border-[#d0d0d0] '>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0] flex justify-start items-center h-[40px]'><strong>Estimated Delivery Time</strong></p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>1-7 business days</p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>5-15 business days</p>

                </div>
                <div className=' w-[33.33%] flex justify-evenly flex-col  md:text-[13px]'>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0] flex justify-start items-center h-[40px]'><strong>Shipment Cost</strong></p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>4.00 USD</p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>Calculated on Checkout</p>

                </div>
               

               </div>

               <div className=' h-[auto] flex justify-evenly flex-col  text-[15px]' >
    <div className='w-[45vw] xl:w-[100%] pt-[2%] md:pt-[5%]'>
        <p className='md:pt-[10%]'><strong>1-Lebanon Orders:</strong></p>
        <p>Delivery period goes from 1 to 7 business days after processing your order with a Charge of USD 4.00 </p>
    </div>
    <div className='pt-[2%]'>
        <p className='md:pt-[10%]'><strong>2-International Orders:</strong></p>
       <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[5%]'><strong>DELIVERY</strong></p>
       <p className='w-[55%] lg:w-[100%]'>Delivery period goes from 5 to15 business days after processing your order. For a better service, please provide us with a detailed address to avoid any conflict.</p>

       <p className='w-[55%] lg:w-[100%] mt-[1%]'>Once your order has been processed and shipped with The Net (SKY NET), you will receive a confirmation e-mail with the tracking number of your package.</p>

<p>This will enable you to track your shipment on <a className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>www.thenet.group/track</a>  </p>
<p>International shipping tariffs are calculated according to the total package weight,  volumetric weight and shipping location.</p>
<p>Payment for shipping will be collected with the purchase and it will be the final price for shipping cost to the customer.</p>
<p className='mt-[1%]'>We try our best to get deliveries out to you on time, but sometimes international deliveries can take longer than expected.</p>

<p>However, feel free to contact us at any time. Our customer care is always ready to help.</p>
<p className='mt-[1%]'>In some very rare case of unavailability of the products, we undertake to notify you within 24 hours from the purchase date.</p>
<p>Under this circumstance, you will be entitled to a full refund.</p>
    </div>

    <div className='pt-[2%]'>
       
       <p className='font-[FahKwang] text-[20px] md:pt-[5%] '> <strong> CUSTOMS, DUTIES AND TAXES</strong> </p>
       <p className='w-[55%] lg:w-[100%]'>COSMO is not responsible for any customs or import taxes applied to your order. All fees imposed during or after shipping are of the responsibility of the customer (tariffs, taxes, etc.)</p>

       <p className='w-[55%] lg:w-[100%] mt-[1%]'>They will be charged upon the package reaching the destination country and they vary widely depending on the country you are situated in.  </p>
   <p className=' mt-[1%]'>Payment of these fees is necessary to release your order from customs.  </p>
    </div>



    <div className='pt-[2%]'>
       
       <p className='font-[FahKwang] text-[20px] md:pt-[5%] '> <strong>DAMAGES</strong></p>
       <p className='w-[55%] lg:w-[100%]'>COSMO is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact The Net on <a href="tel:+96171660774" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>+ 961 1 593 400</a>  to file a claim.</p>

       <p className='w-[55%] lg:w-[100%] mt-[1%] pb-[5%]'>Please save all packaging materials and damaged goods before filing a claim.</p>
  
    </div>

    </div>
          </div>
      </div>


   </div>
  )
}

export default ShippingPolicy