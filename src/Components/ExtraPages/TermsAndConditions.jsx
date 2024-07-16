import React from 'react'
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';
function TermsAndConditions() {
  
    const [t, i18n] = useTranslation("global");

  useEffect(() => {
   const selectedLang = localStorage.getItem("lang");
   if (selectedLang) {
     i18n.changeLanguage(selectedLang);
   }
 }, [i18n]);
  return (
    <div className='w-[100%] px-[5%] h-[auto] lg:py-[2%] pt-[2%] font-[FrutigerLTCom-Roman]'>
    <div className=' px-[2%]'>
      <h1 className='text-[40px] font-[FahKwang]  lg:text-[40px] md:text-[23px]'>{t("terms.title")}</h1>
        <div className=' text-[16px] h-[auto] '>
          
         <div className=' h-[auto] flex justify-evenly flex-col  text-[15px]' >
                  
            <div className='pt-[2%]'>
              <p className='w-[55%] xl:w-[100%] mt-[1%]'>{t("terms.p1")}</p>
              <p className='w-[55%] xl:w-[100%]'>{t("terms.p2")}</p>
              <p>{t("terms.p3")}</p>
              <p>{t("terms.p4")}</p>
            </div>






        <div className='py-[2%]'>
     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.eligibility.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.eligibility.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.eligibility.p2")}</p>
     <p className='w-[80%] xl:w-[100%]'> {t("terms.eligibility.p3")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.eligibility.p4")}</p>




     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.payments.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.payments.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.payments.p2")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.payments.p3")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.payments.p4")}</p>



     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.changes.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.changes.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.changes.p2")}</p>
     <p className='w-[80%] xl:w-[100%]'> {t("terms.changes.p3")}</p>
     

     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.unauthorized.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.unauthorized.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.unauthorized.p2")}</p>
     <p className='w-[80%] xl:w-[100%]'> {t("terms.unauthorized.p3")}</p>
    
 
     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.internet.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.internet.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.internet.p2")}</p>
     <p className='w-[80%] xl:w-[100%]'> {t("terms.internet.p3")}</p>
  

     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.term.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.term.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.term.p2")}</p>
    


     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.rights.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.rights.p1")}</p>
    
     <p className='font-[FahKwang] text-[20px] pt-[2%] md:pt-[10%]'><strong>{t("terms.internationalUsers.title")}</strong></p>
     <p className='w-[80%] mt-[1%] xl:w-[100%]'>{t("terms.internationalUsers.p1")}</p>
     <p className='w-[80%] xl:w-[100%]'>{t("terms.internationalUsers.p2")}</p>







  </div>
            </div>
        </div>
    </div>


 </div>
  )
}

export default TermsAndConditions