import { Link, useParams } from "react-router-dom";
import cart from "../../images/Navbar/white-cart.png";
import { useEffect } from "react";
import axios from "axios";

function OrderSuccessful() {
  const { orderId } = useParams();
  
  useEffect(() => {
    updateCartStatus();
    const isLoggedIn =
      localStorage.getItem("firstName") && localStorage.getItem("clientInfo");

    Object.keys(localStorage).forEach((key) => {
      if (isLoggedIn) {
        if (
          key !== "selectedCurrency" &&
          key !== "firstName" &&
          key !== "clientInfo"
        ) {
          localStorage.removeItem(key);
        }
      } else {
        if (key !== "selectedCurrency") {
          localStorage.removeItem(key);
        }
      }
    });
    window.dispatchEvent(new Event("storage"));
  }, []);

  const updateCartStatus = async () => {
    const res = await axios.get(
      `https://www.cosmo.global/laravel/api/cart-status-update/${orderId}`
    );
    return res.data;
  };




  return (
    <div className="w-[100%] h-[90vh]">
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
                Order Placed Successfully
              </p>
            </div>
            <p className="text-center"> Your order is being processed</p>
            <div className="w-[100%] h-[40px] flex items-center justify-center">
              <Link
                to="/"
                className=" w-[90%] h-[40px] text-white
                    bg-[#676f98] hover:bg-[#2f4672]
                    hover:text-[#E79E7F] flex justify-center items-center"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessful;
