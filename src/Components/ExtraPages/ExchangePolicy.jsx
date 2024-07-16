import React from 'react'
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';

function ExchangePolicy() {
  const [t, i18n] = useTranslation("global");

  useEffect(() => {
   const selectedLang = localStorage.getItem("lang");
   if (selectedLang) {
     i18n.changeLanguage(selectedLang);
   }
 }, [i18n]);


  return (
    <div className='w-[100%] h-[80vh] px-[5%] lg:h-[auto] lg:py-[2%] pt-[2%] font-[FrutigerLTCom-Roman]'>
    <div className=' px-[2%]'>
    <h1 className='text-[40px] font-[FahKwang]  lg:text-[40px] md:text-[25px] md:py-[5%]'>{t("exchangePolicy.titleMain")}</h1>
    <div className='  text-[15px] w-[80%] xl:w-[100%] '>
         <p className=' w-[46vw] xl:w-[100%]'> {t("exchangePolicy.p1")}</p>
         <p> {t("exchangePolicy.p2")}</p>
         <p dangerouslySetInnerHTML={{ __html: t("exchangePolicy.p3") }}/>
         <p className=' w-[47vw] xl:w-[100%]' dangerouslySetInnerHTML={{ __html: t("exchangePolicy.p3") }}/>
         <p> {t("exchangePolicy.p5")}</p>

    </div>
    <div className=' h-[auto] flex justify-evenly flex-col  text-[15px]' >
    <div className='w-[45vw] xl:w-[100%] pt-[2%]'>
        <p className='md:py-[5%]'><strong>{t("exchangePolicy.section1.section1Title")}</strong></p>
        <p>{t("exchangePolicy.section1.sec1p1")}</p>
    </div>
    <div className='pt-[2%]'>
        <p className='md:py-[5%]'><strong>{t("exchangePolicy.section2.section2Title")}</strong></p>
        <p className=' w-[45vw] xl:w-[100%]'>{t("exchangePolicy.section2.sec2p1")}</p>
    <p className=' w-[46vw] xl:w-[100%]'> {t("exchangePolicy.section2.sec2p2")}</p>
    <p className=' w-[45vw] xl:w-[100%]' dangerouslySetInnerHTML={{ __html: t("exchangePolicy.section2.sec2p3") }}/>
    </div>

    </div>
  
        </div>
   </div>
  )
}

export default ExchangePolicy