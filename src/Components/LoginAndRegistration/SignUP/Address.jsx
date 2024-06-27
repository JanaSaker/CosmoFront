import React, { useState, useEffect } from "react";
import 'react-phone-number-input/style.css';
import axios from "axios";
import { Link} from "react-router-dom";
import cart from "../../../images/Navbar/white-cart.png"
import loginImage from "../../../images/Authentication/login-bag.png";
import { IoIosArrowRoundBack } from "react-icons/io";


function Address() {

    const [signUpResult, setSignUpResult] = useState("");
    const [signUpLoading, setSignUpLoading] = useState(false);
    const [countriesReg, setCountriesReg] = useState([]);
    const [registerResponse, setRegisterResponse]= useState(false)
    const [selectedCountry, setSelectedCountry] = useState("Lebanon");
    const [region, setRegion] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [zipcode, setZipcode] = useState("");
    const [apartment, setApartment] = useState("");

    const getCountriesReg = async () => {
        const res = await axios.get("https://www.cosmo.global/laravel/api/shipping-countries");
        setCountriesReg(res.data.message);
       
    };

    useEffect(() => {
        getCountriesReg();
    }, []);

    const handleSignUp = async (e) => {
        e.preventDefault();
        setSignUpLoading(true);
    
        const accntInfo = JSON.parse(localStorage.getItem("clientReg"));
        const account = {
            email: accntInfo.email,
            firstName: accntInfo.firstName,
            gender: accntInfo.gender,
            lastName: accntInfo.lastName,
            password: accntInfo.password,
            phoneNumber: accntInfo.phoneNumber,
            country:selectedCountry,
            region,
            address,
            city,
            zipcode,
            apartment,
        };
    
        try {
            const res = await axios.post('https://www.cosmo.global/laravel/api/user-signup', account);
            setSignUpResult(res.data.message);
            
            if (res.data.message === 'User Registered Successfully') {
                setRegisterResponse(true)
               
                localStorage.removeItem("clientReg");
                return res.data.user;
            } else {
              
                console.error("Registration failed: ", res.data.message);
            }
        } catch (error) {
            console.error("Error during sign up", error);
           
        } finally {
            setSignUpLoading(false);
        }
    };
    
    return (
        <>
{registerResponse===true? <div className='w-[100%] h-[90vh]'>
      <div className='w-[100%] h-[90%] absolute z-[2] flex justify-center items-center'>
        <div className=' w-[450px] h-[300px] xl:right-[28%] xl:top-[40%] flex justify-center items-center'>
            <div className='bg-white w-[80%] h-[100%] flex justify-center items-center flex-col gap-[3%]'>
             <div className=' flex justify-center items-center flex-col'>
             <div className=' w-[70px] bg-[#D1D4E0] h-[70px] rounded-full flex items-center justify-center'>
             <div className=' w-[55px] bg-[#B1B6CA] h-[55px] rounded-full flex items-center justify-center'>
             <div className=' pr-[8%] bg-[#656E9A] w-[40px] h-[40px] rounded-full flex items-center justify-center '>
             <div className=' w-[20px] '>
              <img className='w-[100%] h-[100%] object-cover' src={cart}></img>
              </div>
              </div>
              </div> 
    
              </div>
             
              
              <p className=' font-[600]  text-center'>Sign Up Successful</p>
              </div>
              <p className='text-center'> Log in and enjoy your shopping experience.</p>
               <div className='w-[100%] h-[40px] flex items-center justify-center'>
               <Link to="/login" className=" w-[90%] h-[40px] text-white
                      bg-[#676f98] hover:bg-[#2f4672]
                      hover:text-[#E79E7F] flex justify-center items-center">Back to Login</Link>
                </div>
            </div>
            
        </div>
        </div>
     
        
    </div>:  <div className="">
                <div className="w-[100%] h-[90vh] lg:h-[auto] flex-wrap font-[FrutigerLTCom-Roman] flex items-start justify-start bg-[#F1F5FF]">
                    <div className="w-[50%] lg:w-[100%] h-[100%] lg:h-[auto] flex justify-center xl:pt-[2%] pt-[5%] lg:py-[5%] items-center">
                        <div className="h-[100%] w-[55%] lg:px-[3%] 2xl:w-[80%] lg:w-[100%] flex flex-col">
                            <div className="lg:w-[95%] xl:pb-[2%]">
                                <div className="w-[30px] h-[30px]">
                                    <Link to="/signup-account">
                                        <div className="border-[0.5px] border-[black] rounded-full w-[100%] h-[100%] hover:border-[#E79E7F] cursor-pointer">
                                            <IoIosArrowRoundBack className="w-[100%] h-[100%] hover:text-[#E79E7F]" />
                                        </div>
                                    </Link>
                                </div>
                                <div className="lg:w-[95%] xl:pb-[5%]">
                                    <h1 className="font-[FahKwang] text-[40px] md:text-[8vw] lg:w-[100%]">ADDRESS</h1>
                                    <p className="text-[15px] w-[350px] lg:w-[100%]">Please enter your address below to complete your account creation</p>
                                </div>
                            </div>
                            <form className="w-[100%] xl:justify-start xl:gap-[5%] h-[80%] flex justify-evenly flex-col">
                                <div className="h-[fit-content] flex flex-col justify-evenly">
                                    <div className="flex justify-start flex-col">
                                        <label className="h-[30px] flex items-center">Country <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                        <div className="dropdown-container">
                                            <select
                                                className="h-[4.5vh] px-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px] custom-select cursor-pointer w-[100%] text-[0.8vw] xl:text-[15px]"
                                                value={selectedCountry} required
                                                onChange={(e) => setSelectedCountry(e.target.value)}
                                            >
                                                {countriesReg.map((count) => (
                                                    <option key={count.id} value={count.country_name}>
                                                        {count.country_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex justify-start flex-col">
                                        <label className="h-[30px] flex items-center">Region <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                        <input
                                            type="text" required
                                            value={region}
                                            onChange={(e) => setRegion(e.target.value)}
                                            className="h-[4.5vh] p-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px]"
                                        />
                                    </div>
                                    <div className="flex justify-start flex-col">
                                        <label className="h-[30px] flex items-center">Address <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                        <input
                                            type="text" required
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            className="h-[4.5vh] p-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px]"
                                        />
                                    </div>
                                    <div className="flex justify-between w-[100%]">
                                        <div className="w-[49%]">
                                            <label className="h-[30px] flex items-center">City <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                            <input
                                                type="text" required
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                className="h-[4.5vh] p-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px] w-[100%]"
                                            />
                                        </div>
                                        <div className="w-[49%]">
                                            <label className="h-[30px] flex items-center">Zip Code <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                            <input
                                                type="text"
                                                value={zipcode}
                                                required
                                                onChange={(e) => setZipcode(e.target.value)}
                                                className="h-[4.5vh] p-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px] w-[100%]"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-start flex-col">
                                        <label className="h-[30px] flex items-center">Apartment <span className="text-[#E79E7F] h-[100%]">*</span></label>
                                        <input
                                            type="text"
                                            required
                                            value={apartment}
                                            onChange={(e) => setApartment(e.target.value)}
                                            className="h-[4.5vh] p-[2%] bg-[#F1F5FF] border-[0.5px] border-[black] rounded-[2px]"
                                        />
                                    </div>
                                    <p className="text-[12px]"><span className="text-[#E79E7F]">*</span> Required Fields</p>
                                </div>
                                <div className="flex items-center justify-end flex-col gap-[2%] h-[100px]">
                                    <button
                                        className="w-[100%] h-[4.5vh] text-white bg-[#676f98] hover:bg-[#2f4672] hover:text-[#E79E7F]"
                                        disabled={signUpLoading}
                                        onClick={handleSignUp}
                                    >
                                        {signUpLoading ? 'Loading...' : 'Sign Up'}
                                    </button>
                                    {signUpResult && <p className="text-[#E79E7F] text-[12px]">{signUpResult}</p>}
                                    <p className="text-[12px] text-[#1e335a]">Already have an account? <Link to="/login" className="font-[700] underline underline-offset-1 hover:text-[#E79E7F]">Login</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="w-[50%] lg:w-[100%] h-[100%]">
                        <img src={loginImage} alt="login" className="w-[100%] h-[100%] object-cover" />
                    </div>
                </div>
            </div>}



             
        </>
    );
}

export default Address;
