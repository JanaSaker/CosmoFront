import React from 'react'
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';

function ShippingPolicy() {
  const [t, i18n] = useTranslation("global");

   useEffect(() => {
    const selectedLang = localStorage.getItem("lang");
    if (selectedLang) {
      i18n.changeLanguage(selectedLang);
    }
  }, [i18n]);
  return (
    <div className='w-[100%] px-[5%] h-[auto] lg:py-[2%] pt-[2%] md:pt-[5%] font-[FrutigerLTCom-Roman]'>
      <div className=' px-[2%]'>
        <h1 className='text-[40px] font-[FahKwang]  lg:text-[40px] md:text-[23px]'>{t("shipping.titleMain")}</h1>
          <div className=' text-[16px] h-[auto] '>
            <p>{t("shipping.title")}</p>
            <p dangerouslySetInnerHTML={{ __html: t('shipping.p1') }}/>
               <div className='border-[1px] flex mt-[1%] border-[#d0d0d0] w-[100%] h-[150px] md:mt-[5%]'>
                <div className=' w-[33.33%] md:text-[13px] flex justify-evenly flex-col  '>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0]  flex justify-start items-center h-[40px]'><strong>{t("shipping.shipmentMethod")}</strong></p>
                  <p className=' flex  px-[3%] justify-start items-center h-[40px]'>{t("shipping.leb")}</p>
                  <p className=' flex  px-[3%] justify-start items-center h-[40px]'>{t("shipping.international")}</p>

                </div>
                <div className=' w-[33.33%] flex justify-evenly flex-col md:text-[13px] border-x-[1px] border-[#d0d0d0] '>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0] flex justify-start items-center h-[40px]'><strong>{t("shipping.estimated")}</strong></p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>{t("shipping.lebDays")}</p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>{t("shipping.intDays")}</p>

                </div>
                <div className=' w-[33.33%] flex justify-evenly flex-col  md:text-[13px]'>
                  <p className=' px-[3%] border-b-[1px] border-[#d0d0d0] flex justify-start items-center h-[40px]'><strong>Shipment Cost</strong></p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>{t("shipping.costLeb")}</p>
                  <p className=' flex  px-[3%]  justify-start items-center h-[40px]'>{t("shipping.costInt")}</p>

                </div>
               

               </div>

               <div className=' h-[auto] flex justify-evenly flex-col  text-[15px]' >
    <div className='w-[45vw] xl:w-[100%] pt-[2%] md:pt-[5%]'>
        <p className='md:pt-[10%]'><strong>{t("shipping.lebanonOrder.title")}</strong></p>
        <p>{t("shipping.lebanonOrder.desc")}</p>
    </div>
    <div className='pt-[2%]'>
        <p className='md:pt-[10%]'><strong>{t("shipping.intOrder.title")}</strong></p>
       <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[5%]'><strong>{t("shipping.intOrder.section1Title")}</strong></p>
       <p className='w-[55%] lg:w-[100%]'>{t("shipping.intOrder.sec1p1")}</p>

       <p className='w-[55%] lg:w-[100%] mt-[1%]'>{t("shipping.intOrder.sec1p2")}</p>

<p>{t("shipping.intOrder.sec1p3")} <a className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>www.thenet.group/track</a>  </p>
<p>{t("shipping.intOrder.sec1p4")}</p>
<p>{t("shipping.intOrder.sec1p5")}</p>
<p className='mt-[1%]'>{t("shipping.intOrder.sec1p6")}</p>

<p>{t("shipping.intOrder.sec1p7")}</p>
<p className='mt-[1%]'>{t("shipping.intOrder.sec1p8")}</p>
<p>{t("shipping.intOrder.sec1p9")}</p>
    </div>

    <div className='pt-[2%]'>
       
       <p className='font-[FahKwang] text-[20px] md:pt-[5%] '> <strong>{t("shipping.intOrder.section2Title")}</strong> </p>
       <p className='w-[55%] lg:w-[100%]'>{t("shipping.intOrder.sec2p1")}</p>

       <p className='w-[55%] lg:w-[100%] mt-[1%]'>{t("shipping.intOrder.sec2p2")}</p>
   <p className=' mt-[1%]'>{t("shipping.intOrder.sec2p3")}</p>
    </div>



    <div className='pt-[2%]'>
       
       <p className='font-[FahKwang] text-[20px] md:pt-[5%] '> <strong>{t("shipping.intOrder.section3Title")}</strong></p>
       <p className='w-[55%] lg:w-[100%]' dangerouslySetInnerHTML={{ __html: t('shipping.intOrder.sec3p1') }}/>

       <p className='w-[55%] lg:w-[100%] mt-[1%] pb-[5%]'>{t("shipping.intOrder.sec3p2")}</p>
  
    </div>

    </div>
          </div>
      </div>


   </div>
  )
}

export default ShippingPolicy