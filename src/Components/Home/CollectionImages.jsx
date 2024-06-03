import coll1 from "../../images/Home/Banner1.jpg"
import coll2 from "../../images/Home/Banner2.jpg"
import coll4 from "../../images/Home/Banner3.jpg"

function CollectionImages() {

    const data=[
        {
            id:1,
            title:'SPRING COLLECTION',
            src:{coll1},
            designer:'Dr Yuka',
            description:"OUR BRANDS STANDS FOR ALL UNIQUE WOMEN WITH A STRONG SENSE OF IDENTITY WHO IS FUNNY, ADVENTUROUS, ROMANTIC AND DO NOT WANT TO CONFORM TO THE TRADITIONAL."

        },
        {
            id:2,
            title:'BEST SELLER',
            src:{coll2},
            designer:'St-  Nicole',
            description:"A MELODIC SYMPHONY OF FASHION"

        },
        {
            id:3,
            title:'COSMO BAGS',
            src:{coll4},
            designer:'St-  Nicole',
            description:"A MELODIC SYMPHONY OF FASHION"

        }
    ]
  return (
    <div>
        

<div className="relative w-[100%] h-[auto]">
       
       <div className="absolute inset-y-0 right-[25%] lg:right-[25%] flex flex-col w-[100%]  justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] w-[300px] text-center leading-[0.9] text-white">FASHION AS UNIQUE</h1>
           <h2 className="text-[1.8vw] lg:text-[2.8vw] font-[400] font-[Playball-Regular] ">as you are</h2>
           <p className="w-[30%] lg:w-[40%] text-[1vw] lg:text-[1.5vw] text-center text-white pb-[1%] font-[FahKwang] tracking-[2px]">PRELUDE / SS24</p>
           <button className="hover:text-[white] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw] hover:border-white border-black border-[1px] text-black px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px] font-[600]">
               VIEW COLLECTION
           </button>
       </div>
   
   <img src={coll1} alt="Image" className="w-full"/>
</div>


<div className="relative w-[100%] h-[auto]">
       
       <div className="absolute  top-[30%] lg:top-[20%] flex flex-col w-[100%] pl-[9%]  justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-black">COSMO</h1>
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-black "> YOUR LIFESTYLE</h1>
           <h2 className="text-[1.8vw] lg:text-[2.8vw] font-[400] font-[Playball-Regular]">Partner</h2>
           <p className="w-[30%] lg:w-[40%] text-[1vw] lg:text-[1.5vw] text-center text-black pb-[1%] font-[FahKwang] tracking-[2px]">PRELUDE / SS24</p>
           <button className="hover:text-[black] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw]  hover:border-white  font-[600] border-black border-[1px] text-black px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px]">
               VIEW COLLECTION
           </button>
       </div>
   
   <img src={coll2} alt="Image" className="w-full"/>
</div>



<div className="relative w-[100%] flex justify-end items-end h-[auto]">
       
       <div className="absolute top-[40%] lg:top-[55%]  pr-[5%] flex flex-col justify-center items-center">
           <h1 className="text-[2.5vw] lg:text-[3.5vw] font-[400] font-[FahKwang] text-center leading-[0.9] text-white">A SYMPHONIC</h1>
           <h2 className="text-[1.8vw] text-[white] lg:text-[2.8vw] font-[400] font-[Playball-Regular]">Signature</h2>
           <p className="  text-[1vw] lg:text-[1.5vw] text-center font-[FahKwang] text-white pb-[2%] tracking-[2px]">PRELUDE / SS24</p>
           <button className="hover:text-[white] flex justify-center items-center text-[0.8vw] lg:text-[1.5vw]  hover:border-white border-white border-[1px] text-white px-[15px] py-[5px] lg:px-[2px] lg:py-[1px] rounded-[20px]  font-[600]">
               VIEW COLLECTION
           </button>
       </div>
   
   <img src={coll4} alt="Image" className="w-full"/>
</div>



    </div>
  
  )
}

export default CollectionImages
