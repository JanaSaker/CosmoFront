import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import loginImage from "../../images/Authentication/login-bag.png";
import axios from "axios";
import cart from "../../images/Navbar/white-cart.png";

import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

function ResetPassword() {
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const { userId } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [updateResponse, setUpdateResponse] = useState(false);
  const [error, setError] = useState("");

  const PREFIX_LENGTH = 100;
  const SUFFIX_LENGTH = 8;

  const extractUserId = (obfuscatedUserId) => {
    return obfuscatedUserId.slice(
      PREFIX_LENGTH,
      obfuscatedUserId.length - SUFFIX_LENGTH
    );
  };

  const obfuscatedUser = userId;
  const user = obfuscatedUser ? extractUserId(obfuscatedUser) : null;

  const handleForgotPasswordUpdate = async (e) => {
    e.preventDefault();
    setLoadingUpdate(true);
    try {
      const res = await axios.post(
        `https://www.cosmo.global/laravel/api/reset-password-update/${user}`,
        {
          password: newPassword,
        }
      );
      setLoadingUpdate(false);
      if (res.status === 200) {
        setUpdateResponse(true);
      } else {
        setError("Invalid user ID. Please try again.");
      }
      return res.data;
    } catch (error) {
      setLoadingUpdate(false);
      setError("An error occurred. Please try again later.");
    }
  };

  return (
    <>
      <div className="w-[100%] h-[90vh]">
        {updateResponse ? (
          <div className="w-[100%] h-[90%] absolute z-[2] flex justify-center items-center">
            <div className=" w-[450px] h-[300px] xl:right-[28%] xl:top-[40%] flex justify-center items-center">
              <div className="bg-white w-[80%] h-[100%] flex justify-center items-center flex-col gap-[3%]">
                <div className=" flex justify-center items-center flex-col">
                  <div className=" w-[70px] bg-[#D1D4E0] h-[70px] rounded-full flex items-center justify-center">
                    <div className=" w-[55px] bg-[#B1B6CA] h-[55px] rounded-full flex items-center justify-center">
                      <div className=" pr-[8%] bg-[#656E9A] w-[40px] h-[40px] rounded-full flex items-center justify-center ">
                        <div className=" w-[20px] ">
                          <img
                            className="w-[100%] h-[100%] object-cover"
                            src={cart}
                          ></img>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className=" font-[600]  text-center">
                    Password Changed Successfully
                  </p>
                </div>
                <p className="text-center">
                  Your password has been updated successfully
                </p>
                <div className="w-[100%] h-[40px] flex items-center justify-center">
                  <Link
                    to="/login"
                    className=" w-[90%] h-[40px] text-white
                  bg-[#676f98] hover:bg-[#2f4672]
                  hover:text-[#E79E7F] flex justify-center items-center"
                  >
                    Back to Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-[100%] lg:h-[auto] h-[90vh] flex-wrap font-[FrutigerLTCom-Roman] flex items-center justify-center bg-[#F1F5FF]">
            <div className="w-[50%] lg:w-[100%] h-[100%] p-[5%] xl:px-[0%] flex justify-center items-center flex-col">
              <div className="w-[80%]  xl:w-[100%] h-[100%] flex justify-start items-center flex-col">
                <div className="w-[80%] lg:w-[95%]">
                  <h1 className="font-[FahKwang] text-[40px] md:text-[8vw]">
                    RESET PASSWORD
                  </h1>
                  <p className="text-[15px]">
                    Please add your new password below.
                  </p>
                </div>
                <form
                  className="w-[80%] lg:w-[95%] h-[250px] flex justify-start flex-col"
                  onSubmit={handleForgotPasswordUpdate}
                >
                  <div className=" flex flex-col justify-evenly h-[100%]">
                    <div className="flex justify-start flex-col pt-[1%] relative">
                      <label className=" h-[30px] flex items-center">
                        Password{" "}
                        <span className=" h-[100%] text-[#E79E7F]">*</span>
                      </label>
                      <input
                        type={showNewPassword ? "text" : "password"}
                        className="h-[40px] p-[2%] bg-[#F1F5FF] border-[1px] border-[black] rounded-[2px] pr-[30px]"
                        value={newPassword}
                        autoComplete="pass"
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                      {showNewPassword ? (
                        <IoEyeOffOutline
                          className="absolute hover:text-[#E79E7F] right-[10px] top-[70%] transform translate-y-[-50%] cursor-pointer"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        />
                      ) : (
                        <IoEyeOutline
                          className="absolute hover:text-[#E79E7F] right-[10px] top-[70%] transform translate-y-[-50%] cursor-pointer"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        />
                      )}
                    </div>
                    {error && (
                      <p className="text-[#E79E7F] text-[12px]">{error}</p>
                    )}
                    <div className="flex items-center justify-between flex-col h-[80px]">
                      <button
                        className=" w-[100%] h-[40px] text-white
                  bg-[#676f98] hover:bg-[#2f4672]
                  hover:text-[#E79E7F]"
                        disabled={loadingUpdate}
                      >
                        {loadingUpdate ? "Loading..." : "Update Password"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="w-[50%] lg:w-[100%] h-[100%]">
              <img
                src={loginImage}
                alt="login"
                className="w-[100%] h-[100%] object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ResetPassword;
