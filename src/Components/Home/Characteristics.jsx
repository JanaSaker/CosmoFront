import luxury from "../../images/Home/cosmo_website_icon4.png"
import designed from "../../images/Home/cosmo_website_icon5.png"
import shipping from "../../images/Home/cosmo_website_icon6.png"

function Characteristics() {
  return (
    <div className="h-[auto] w-[100%] p-[5%] px-[15%] lg:px-[10%] ">
        <div className="flex justify-evenly items-start">
            <div className=" w-[35%] h-[100%] flex justify-center items-center flex-col">
            <img className="w-[200px] lg:w-[20vw]" src={luxury}></img>
            <p className="text-[20px] leading-[1] font-[FrutigerLTCom-Roman] w-[60%] xl:w-[100%] lg:text-[2vw] text-center">LUXURY FOR THE COSMOPOLITAN WOMAN</p>
            </div>
           
            <div className=" w-[35%]  h-[100%] flex justify-center items-center flex-col">
            <img className=" w-[200px] lg:w-[20vw] " src={designed}></img>
            <p className="text-[20px] leading-[1] font-[FrutigerLTCom-Roman] w-[55%]  xl:w-[100%] lg:text-[2vw] text-center">DESIGNED & PRODUCED IN LEBANON</p>
            </div>
            <div className="  w-[35%] flex justify-center items-center flex-col">
            <img className="w-[200px] lg:w-[20vw]" src={shipping}></img>
            <p className="text-[20px] leading-[1] font-[FrutigerLTCom-Roman] w-[45%] xl:w-[80%]  lg:text-[2vw] text-center">WORLDWIDE SHIPPING</p>

            </div>

        </div>

    </div>
  )
}

export default Characteristics