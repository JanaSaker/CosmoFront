import React from 'react'
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';

function PaymentPolicy() {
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
      <h1 className='text-[40px] font-[FahKwang]  lg:text-[40px] md:text-[23px]'>{t("paymentPolicyPage.mainTitle")}</h1>
        <div className=' text-[16px] h-[auto] '>
          
             <div className=' h-[auto] flex justify-evenly flex-col  text-[15px]' >
                  
             <div className='pt-[2%]'>

     <p className='font-[FahKwang] text-[20px] pt-[2%] md:py-[5%]'><strong>{t("paymentPolicyPage.section1.title")}</strong></p>
     <p className='w-[55%] xl:w-[100%]'>{t("paymentPolicyPage.section1.sec1p1")}</p>

     <p className='w-[55%] xl:w-[100%] mt-[1%]'>{t("paymentPolicyPage.section1.sec1p2")}</p>

<p className='w-[55%] xl:w-[100%] mt-[1%]'>{t("paymentPolicyPage.section1.sec1p3")}</p>
<p className='w-[55%] xl:w-[100%] mt-[1%]'>{t("paymentPolicyPage.section1.sec1p4")}</p>


  </div>






        <div className='py-[2%]'>
     <p className='font-[FahKwang] text-[20px] pt-[2%] md:py-[5%]'><strong>{t("paymentPolicyPage.section2.title")}</strong></p>
     <p className='mt-[1%] '><strong>{t("paymentPolicyPage.section2.COD.title")}</strong></p>
     <p className='w-[55%] xl:w-[100%]'>{t("paymentPolicyPage.section2.COD.sec2p1")}</p>


     <p className='mt-[1%] md:mt-[5%]'><strong>{t("paymentPolicyPage.section2.DebitCard.title")}</strong></p>
     <p className='w-[55%] xl:w-[100%]'>{t("paymentPolicyPage.section2.DebitCard.sec2p1")}</p>

     <p className='w-[55%] xl:w-[100%] mt-[1%]'dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.DebitCard.sec2p2") }}/>

<p className='pt-[1%] w-[55%] xl:w-[100%]' dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.DebitCard.sec2p3") }}/>


<p  className='pt-[1%]' dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.DebitCard.sec2p4") }}/>
<p>{t("paymentPolicyPage.section2.DebitCard.sec2p5")}</p>


<p className='mt-[1%]'>{t("paymentPolicyPage.section2.DebitCard.sec2p6")} </p>

<p>{t("paymentPolicyPage.section2.DebitCard.sec2p7")}</p>
<p className='mt-[1%]'>{t("paymentPolicyPage.section2.DebitCard.sec2p8")}</p>


<p dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.DebitCard.sec2p9") }}/>
  

  <p className='mt-[1%] md:mt-[5%]'><strong>{t("paymentPolicyPage.section2.WireTransfer.title")}</strong></p>
     <p className='w-[55%] xl:w-[100%]' dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.WireTransfer.sec3p1") }}/>

     <p className='w-[55%] xl:w-[100%] mt-[1%]' dangerouslySetInnerHTML={{ __html: t("paymentPolicyPage.section2.WireTransfer.sec3p2") }}/>

  
  
  </div>
            </div>
        </div>
    </div>


 </div>
  )
}

export default PaymentPolicy