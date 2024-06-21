import React from 'react'
import image1 from "../../images/AboutUs/aboutus_1.jpg"
import image2 from "../../images/AboutUs/aboutus_2.jpg"
import image3 from "../../images/AboutUs/aboutus_3.jpg"
import diamond from "../../images/AboutUs/Vector.svg"
import peachC from "../../images/AboutUs/C peach on blue.png"
import parrot from "../../images/Home/parrot.png"
import Characteristics from '../Home/Characteristics'
function AboutUs() {
  return (
    <div className=' bg-[white]'>

    
    <div className='w-[100%] uppercase  bg-[#F1F1F1] xl:h-[auto] flex flex-row lg:flex-col justify-between items-center h-[80vh]'>
        <div className='w-[50%] lg:w-[80%] lg:py-[5%] md:pt-[10%]  flex justify-center flex-col items-center text-center 2xl:p-[0%]  p-[5%] '>
           <div className=' flex justify-center flex-col items-center '>
            <div className=' flex justify-center w-[100%] items-center flex-col '>
                <h1 className='text-[50px] md:w-[100%] font-[FahKwang] px-[2%] xl:text-[35px] md:text-[25px] sm:text-[20px]'>ESSENCE OF COSMO</h1>
                
                <img src={diamond} className=' w-[100px] '></img>
                
                
            </div>
            <div className=' flex justify-center items-center  p-[2%]'>
                <p className=' xl:w-[100%]  w-[80%]'>COSMO is a Lebanese Designer Brand curated under the visionary expertise of designer Ziad Ghanem since 1996. Here, the threads of tradition intertwine seamlessly with modern aesthetics, resulting in an exquisite harmony of timeless elegance. Our philosophy is elegantly simple yet profoundly impactful – to create a style that stands as a testament to enduring beauty, whispering elegance in every meticulously crafted stitch.</p>
            </div>
            <div className='   flex justify-center items-center  px-[2%]'>
                <p className=' xl:w-[100%]  w-[80%] md:pt-[2%]'>With meticulous attention to detail and a devotion to impeccable tailoring, we at COSMO craft garments that transcend mere fabric and form – they are an artful expression of individuality. Ziad Ghanem's design philosophy breathes life into every piece, infusing them with a touch of his visionary creativity.

</p>
            </div>
            </div>

        </div>
        <div className=' h-[100%]  lg:w-[70%]   w-[50%] flex justify-center '>
            <div className=' h-[100%] xl:h-[auto]  w-[60%] '>
                <img className='w-[100%] border-[1px] border-t-[0px] border-white h-[100%] object-cover' src={image2} />
            </div>
            <div className='w-[40%] h-[100%]'>
                <div className=' border-[1px] h-[65%] border-t-[0px] border-white'>
                <img src={image1} className='w-[100%]  h-[100%] object-cover' alt="" />

                </div>
                
                <div className='xl:h-[auto] h-[35%] border-[1px] border-white'>
                <img src={peachC} className='h-[100%] w-[100%] object-cover' alt="" />

                </div>
               
            </div>
        </div>

    </div>
    <div className=' bg-[white]   w-[100%] flex justify-center items-center flex-col p-[5%] text-center'>
    <div className=' flex justify-center  w-[100%] items-center flex-col '>
        <img src={parrot} className=' xl:w-[80px] pb-[1%] w-[100px] '></img>
         <h1 className='text-[50px] md:w-[100%] font-[FahKwang] px-[2%] xl:text-[35px] md:text-[25px] sm:text-[20px]'>FEARLESS DISTINCTION</h1>
    </div>
    <div className=' flex justify-center uppercase flex-col items-center'>
        <p className='w-[84%] xl:w-[100%] py-[1%]'>At COSMO, we take pride in our unconventional approach, embracing the power of distinctive designs that effortlessly captivate the eye and stir the soul. Our dedication to sourcing remarkable fabrics ensures that each piece feels as luxurious as it looks, embodying our commitment to your unparalleled comfort and confidence.</p>
        <p  className='w-[84%] xl:w-[100%]'> In the world of COSMO, every collection is a celebration of the audacity of bold design. Each creation stands as a testament to Ziad Ghanem's unique vision, encapsulating the essence of our brand. We understand that fashion is a deeply personal statement, and our designs empower modern women to embrace their distinct identity with grace and flair.</p>
    </div>




    </div>

    <div className=' flex  justify-between lg:h-[auto] lg:flex-col items-center relative w-[100%] h-[100vh]  xl:h-[90vh]'>
    <div className=' absolute top-[0%] md:w-[100%] lg:w-[70%] lg:pb-[2%] lg:h-[50%] lg:relative  xl:left-[2%] lg:left-[0%] left-[10%] w-[40%] h-[100%]  '>
    <img className='w-[100%] h-[100%] object-cover lg:object-contain ' src={image1}></img>
    </div>
<div className='uppercase lg:w-[100%] h-[85%] bg-[#F1F1F1] lg:py-[5%] justify-end items-center flex flex-row '>
    
    <div className=' text-center flex  h-[100%] lg:w-[100%] justify-center w-[50%] items-center flex-col '>
                <h1 className='text-[50px] md:w-[100%] font-[FahKwang]  xl:text-[35px] md:text-[25px] sm:text-[20px]'>Lasting Impressions</h1>
                
                <img src={diamond} className=' w-[100px] '></img>
     <div className=' flex justify-center items-center  p-[2%]'>
      <p className=' xl:w-[100%]  w-[80%]'>Each piece from COSMO is an exquisite embodiment of exclusivity, exuding its own narrative and character. Our designs reflect the diversity of those who wear them, providing a canvas for self-expression.

</p>
     </div>
     <div className='   flex justify-center items-center  px-[2%] '>
         <p className=' xl:w-[100%]  w-[80%] md:pt-[2%]'>As we curate for modern businesswomen, and for those who aspire to leave a lasting impression at events and special occasions, COSMO stands as a trusted companion in your pursuit of elegance. Join us on a journey where heritage meets innovation, and where every garment bears witness to a unique story. Explore the captivating world of COSMO and experience the seamless fusion of tradition and contemporary allure, where the pursuit of elegance knows no bounds.</p>
     </div>            
                
     </div>

</div>

    </div>
   
   



    </div>
  )
}

export default AboutUs