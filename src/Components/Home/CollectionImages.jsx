import { Link } from "react-router-dom";
import coll1 from "../../images/Home/Banner1.jpg"
import coll2 from "../../images/Home/Banner2.jpg"
import coll4 from "../../images/Home/Banner3.jpg" 
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
function CollectionImages() {
   const [t, i18n] = useTranslation("global");

  useEffect(() => {
    const selectedLang = localStorage.getItem("lang");
    if (selectedLang) {
      i18n.changeLanguage(selectedLang);
    }
  }, [i18n]);

  return (
    <div className="flex flex-col justify-center items-center" >
        

<Link to="/collection/prelude" className="relative w-[100%] h-[auto] mt-[5%] md:mt-[15%]">
      
       <div  className="absolute inset-y-0 right-[25%] lg:right-[25%] flex flex-col w-[100%]  justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] w-[300px] text-center leading-[0.9] text-white">{t("homePage.banners.first.title")}</h1>
           <h2 className="text-[1.8vw] lg:text-[2.8vw] font-[400] font-[Playball-Regular] ">{t("homePage.banners.first.desc")}</h2>
           <p className="w-[30%] lg:w-[40%] text-[1vw] lg:text-[1.5vw] text-center text-white pb-[1%] font-[FahKwang] tracking-[2px]">{t("homePage.banners.first.coll")}</p>
           <Link  className="hover:text-[white] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw] hover:border-white border-black border-[1px] text-black px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px] font-[600]">
           {t("homePage.banners.viewCollection")}
           </Link>
       </div>
   
   <img src={coll1} alt="Image" className="w-full"/>
</Link>
<div className="w-[100%] bg-[#214fac] flex justify-center items-center"/>


<Link to="/collection/prelude" className="relative w-[100%] h-[auto] mt-[3%] md:mt-[5%]">
       
       <div  className="absolute  top-[30%] lg:top-[20%] flex flex-col w-[100%] pl-[9%]  justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-black">{t("homePage.banners.second.title")}</h1>
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-black "> {t("homePage.banners.second.desc")}</h1>
           <h2 className="text-[1.8vw] lg:text-[2.8vw] font-[400] font-[Playball-Regular]">{t("homePage.banners.second.title2")}</h2>
           <p className="w-[30%] lg:w-[40%] text-[1vw] lg:text-[1.5vw] text-center text-black pb-[1%] font-[FahKwang] tracking-[2px]">{t("homePage.banners.second.coll")}</p>
           <Link  className="hover:text-[black] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw]  hover:border-white  font-[600] border-black border-[1px] text-black px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px]">
             {t("homePage.banners.viewCollection")}
           </Link>
       </div>
   
   <img src={coll2} alt="Image" className="w-full"/>
</Link>


<div className="w-[50%] bg-[#214fac] flex justify-center items-center"/>
<Link to="/collection/prelude" className="relative w-[100%] flex justify-end items-end h-[auto] mt-[3%] md:mt-[5%] ">
       
       <div className="absolute top-[40%] lg:top-[55%]  pr-[5%] flex flex-col justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-white">{t("homePage.banners.third.title")}</h1>
           <h2 className="text-[1.8vw] text-[white] lg:text-[2.8vw] font-[400] font-[Playball-Regular]">{t("homePage.banners.third.desc")}</h2>
           <p className="  text-[1vw] lg:text-[1.5vw] text-center font-[FahKwang] text-white pb-[2%] tracking-[2px]">{t("homePage.banners.third.coll")}</p>
           <Link  className="hover:text-[white] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw]  hover:border-white border-white border-[1px] text-white px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px]  font-[600]">
             {t("homePage.banners.viewCollection")}
           </Link>
       </div>
   
   <img src={coll4} alt="Image" className="w-full"/>
</Link>



    </div>
  
  )
}

export default CollectionImages
