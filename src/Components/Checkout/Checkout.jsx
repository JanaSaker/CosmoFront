import React, { useRef, useState, useEffect } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link, Navigate, useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-number-input";
import axios from "axios";

function Checkout() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState("");
  const [subtotal, setSubtotal] = useState("");
  const [shippingFee, setShippingFee] = useState("");
  const [currencyValue, setCurrencyValue] = useState(1);
  const selectedCurrency = localStorage.getItem("selectedCurrency");
  const getCountry = JSON.parse(localStorage.getItem("country"));
  const [configureId, setConfigureId] = useState("");
  const [orderloading, setOrderLoading] = useState(false);
  const [userAddress, setUserAddress] = useState({});
  const PREFIX_LENGTH = 250;
  const SUFFIX_LENGTH = 8;
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const addressRef = useRef(null);
  const apartmentRef = useRef(null);
  const cityRef = useRef(null);
  const regionRef = useRef(null);
  const zipCodeRef = useRef(null);
  const notesRef = useRef(null);
  const navigate = useNavigate();

  //In order to extrcat userId and cartId
  const extractUserId = (obfuscatedUserId) => {
    return obfuscatedUserId.slice(
      PREFIX_LENGTH,
      obfuscatedUserId.length - SUFFIX_LENGTH
    );
  };

  const obfuscatedUser = localStorage.getItem("clientInfo");
  const user = obfuscatedUser ? extractUserId(obfuscatedUser) : null;

  const extractCartId = (obfuscatedCartId) => {
    return obfuscatedCartId.slice(
      PREFIX_LENGTH,
      obfuscatedCartId.length - SUFFIX_LENGTH
    );
  };

  const obfuscatedCart = localStorage.getItem("cartInfo");
  const carthidden = obfuscatedCart ? extractCartId(obfuscatedCart) : null;
  //In order to extrcat userId and cartId

  //fetching users and guest's cart items
  const getProductsInCart = async () => {
    const cartId = carthidden;
    const res = await axios.get(
      `https://www.cosmo.global/laravel/api/cartItems-checkout/${cartId}`
    );
    setCartItems(res.data);
    setTotal(res.data.total);
    setSubtotal(res.data.subtotal);
    setShippingFee(res.data.shippingFee);
  };

  useEffect(() => {
    getProductsInCart();
  }, []);
  //fetching users and guest's cart items

  //For Currency update when chosing anew currency value

  useEffect(() => {
    const fetchCurrencyValue = async () => {
      try {
        const response = await axios.post(
          "https://www.cosmo.global/laravel/api/currency-name",
          {
            currency_name: selectedCurrency,
          }
        );
        setCurrencyValue(response.data.currency_value);
      } catch (error) {
        console.error("Error fetching currency value:", error);
      }
    };

    fetchCurrencyValue();
  }, [selectedCurrency]);
  //For Currency update when chosing anew currency value

  // Functionality for COD and onlinepayment for both guests and users
  const handleSubmitCOD = async (event) => {
    event.preventDefault();

    const data = {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      email: emailRef.current.value,
      phoneNumber,
      address: addressRef.current.value,
      apartment: apartmentRef.current.value,
      city: cityRef.current.value,
      region: regionRef.current.value,
      zipCode: zipCodeRef.current.value,
      note: notesRef.current.value,
      shippingFee,
      status: "Order Completed",
      totalAmount: total,
      currency: selectedCurrency,
      currencyRate: currencyValue,
      cart_id: carthidden,
      shipping_country_id: getCountry.id,
      user_auth_id: user,
    };
    const buttonValue = event.nativeEvent.submitter.value;

    if (buttonValue === "online") {
     initiateCheckoutUserOnline()

    } else if (buttonValue === "COD") {
      try {
        setOrderLoading(true);

        const res = await axios.post("https://www.cosmo.global/laravel/api/order", data);
        const orderId = res.data.order.id;
        await axios.post("https://www.cosmo.global/laravel/api/payment", {
          paymentMethod: "COD",
          status: "Processing",
          total,
          order_id: orderId,
        });
        await axios.post(
          `https://www.cosmo.global/laravel/api/decreaseProduct/${orderId}`
        );

        await sendConfirmationEmail(orderId);
        navigate(`/order-successful/${orderId}`);
        setOrderLoading(false);
      } catch (error) {
        console.error("Error submitting COD order:", error);
      }
      setOrderLoading(false);
    }
  };

  const sendConfirmationEmail = async (orderId) => {
    const emailInfo = {
      orderId,
      email: emailRef.current.value,
      subtotal,
      shippingFee,
      total,
      note: notesRef.current.value,
      address: addressRef.current.value,
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      phoneNumber,
      region: regionRef.current.value,
      city: cityRef.current.value,
      countryName: getCountry.name,
      zipCode: zipCodeRef.current.value,
      apartment: apartmentRef.current.value,
      product: cartItems.product?.map((item) => ({
        productName: item.productName,
        size: item.pivot.size.size,
        quantity: item.pivot.quantity,
        price: item.pivot.productPrice,
        productSKU: item.productSKU,
        media1: item.media1,
      })),
    };

    console.log("email mssg", emailInfo);
    const res = await axios.post(
      "https://www.cosmo.global/laravel/api/orderConfirmation",
      emailInfo
    );
    console.log("email mssg", res.data);
  };

  // Functionality for COD and onlinepayment for both guests and users

  // To fetch User Address When Logged In
  const fetchUserAddress = async () => {
    const res = await axios.get(
      `https://www.cosmo.global/laravel/api/user-address/${user}`
    );

    setUserAddress(res.data.user);
  };

  const fillAddressFields = () => {
    if (userAddress) {
      firstNameRef.current.value = userAddress.FirstName || "";
      lastNameRef.current.value = userAddress.LastName || "";
      emailRef.current.value = userAddress.Email || "";
      setPhoneNumber(userAddress.phone_number || "");
      addressRef.current.value = userAddress.address || "";
      apartmentRef.current.value = userAddress.apartment || "";
      cityRef.current.value = userAddress.city || "";
      regionRef.current.value = userAddress.region || "";
      zipCodeRef.current.value = userAddress.zip_code || "";
    }
  };

  useEffect(() => {
    fillAddressFields();
  }, [userAddress]);
  // To fetch User Address When Logged In


  //Online Payment
    const initiateCheckoutUserOnline = async () => {
      const data = {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      email: emailRef.current.value,
      phoneNumber,
      address: addressRef.current.value,
      apartment: apartmentRef.current.value,
      city: cityRef.current.value,
      region: regionRef.current.value,
      zipCode: zipCodeRef.current.value,
      note: notesRef.current.value,
      shippingFee,
      status: "Order in progress",
      totalAmount: total,
      currency: selectedCurrency,
      currencyRate: currencyValue,
      cart_id: carthidden,
      shipping_country_id: getCountry.id,
      user_auth_id: user,
    };
        const res = await axios.post("https://www.cosmo.global/laravel/api/order", data);
        const orderId = res.data.order.id;
    console.log("orderId from setOrderId", orderId);
    const apiUrl = "https://www.cosmo.global/laravel/api/initiate-checkout";
    const requestData = {
      orderId,
      email: emailRef.current.value,
      subtotal,
      shippingFee,
      total,
      note: notesRef.current.value,
      address: addressRef.current.value,
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      phoneNumber,
      region: regionRef.current.value,
      city: cityRef.current.value,
      countryName: getCountry.name,
      zipCode: zipCodeRef.current.value,
      apartment: apartmentRef.current.value,
      product: cartItems.product?.map((item) => ({
        productName: item.productName,
        size: item.pivot.size.size,
        quantity: item.pivot.quantity,
        price: item.pivot.productPrice,
        productSKU: item.productSKU,
        media1: item.media1,
      })),
    };
    const username = "merchant.TEST06107600";
    const password = "1c04f257c60207b0b17047151e611fd5";
    const credentials = `${username}:${password}`;
    const encodedCredentials = btoa(credentials);

    const headers = {
      Authorization: `Basic ${encodedCredentials}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      "Cache-Control": "no-cache",
    };

    console.log("Request Payload:", requestData);
    console.log("Headers:", headers);
console.log("before")
    try {
      const response = await axios.post(apiUrl, requestData, { headers });
      const test = response.data.session;
      setConfigureId(test);
      
      console.log("tresponse for initiateest", test)
      console.log("within")
      console.log("test.updateStatus", test.updateStatus)
    
      
    } catch (error) {
      console.error("Error during Creating Checkout:", error);
      console.log("Full Error Response:", error.response);
    }
    console.log("after")
   
  };

  if (configureId.updateStatus==='SUCCESS') {
    console.log("within if")
    window.Checkout.configure({
      session: {
        id: configureId.id,
        version: configureId.version,
      },
      
    });
    window.Checkout.showPaymentPage()
  }
 

    //Online Payment


  return (
    <div className="px-[6%] py-[2%] w-[100%] lg:h-[auto]">
      <div className="flex flex-col justify-evenly sm:justify-start sm:gap-[2%] h-[100%] w-[100%]">
        <div className="pl-[3%]">
          <div className="w-[30px] h-[30px]">
            <Link to="/cart">
              <div className="border-[0.5px] border-[black] rounded-full w-[100%] h-[100%] hover:border-[#E79E7F] cursor-pointer">
                <IoIosArrowRoundBack className="w-[100%] h-[100%] hover:text-[#E79E7F]" />
              </div>
            </Link>
          </div>
          <h1 className="text-[40px] md:w-[100%] font-[FahKwang] xl:text-[35px] md:text-[25px] sm:text-[20px]">
            CHECKOUT
          </h1>
          {obfuscatedUser ? (
            <button onClick={fetchUserAddress} className="border-none mb-[1%]">
              Same As Address
            </button>
          ) : (
            <></>
          )}
        </div>
        <div className="flex justify-evenly lg:flex-col">
          <div className="w-[100%] h-[100%] ">
            <form
              className=" flex justify-evenly lg:flex-col"
              onSubmit={handleSubmitCOD}
            >
              <div className="bg-[white] px-[5%] py-[2%] rounded-[2px] h-[auto] w-[55%] lg:w-[100%]">
                <div className="pb-[1%] w-[100%]">
                  <p className="font-[FahKwang] text-[20px]">
                    SHIPPING ADDRESS
                  </p>
                </div>
                <div className="flex justify-between w-[100%]">
                  <div className="flex justify-start flex-col w-[49%]">
                    <label className="h-[30px] flex items-center">
                      First Name{" "}
                    </label>
                    <input
                      ref={firstNameRef}
                      type="text"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                  <div className="flex justify-start flex-col w-[49%]">
                    <label className="h-[30px] flex items-center">
                      Last Name{" "}
                    </label>
                    <input
                      ref={lastNameRef}
                      type="text"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-between w-[100%]">
                  <div className="flex justify-start flex-col w-[49%]">
                    <label className="h-[30px] flex items-center">Email </label>
                    <input
                      ref={emailRef}
                      type="email"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                  <div className="w-[49%]">
                    <label className="h-[30px] flex items-center">
                      Phone Number <span className="text-[#E79E7F]">*</span>
                    </label>
                    <div className="">
                      <div className="">
                        <PhoneInput
                          className="bg-transparent border-[0.5px] border-[black] px-[2%] rounded-[2px] w-[100%] countryCode"
                          international
                          required
                          countryCallingCodeEditable={false}
                          defaultCountry="LB"
                          value={phoneNumber}
                          onChange={setPhoneNumber}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Address </label>
                  <input
                    ref={addressRef}
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                    required
                  />
                </div>
                <div className="flex justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">
                    Apartment{" "}
                  </label>
                  <input
                    ref={apartmentRef}
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                    required
                  />
                </div>
                <div className="flex justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">City </label>
                  <input
                    ref={cityRef}
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                    required
                  />
                </div>
                <div className="flex justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Region </label>
                  <input
                    ref={regionRef}
                    type="text"
                    className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                    required
                  />
                </div>
                <div className="flex justify-between w-[100%]">
                  <div className="flex justify-start flex-col w-[65%]">
                    <label className="h-[30px] flex items-center">
                      Country{" "}
                    </label>
                    <div className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px] bg-[#E8F0FE]">
                      {getCountry.name}
                    </div>
                  </div>
                  <div className="flex justify-start flex-col w-[33%]">
                    <label className="h-[30px] flex items-center">
                      Zip Code{" "}
                    </label>
                    <input
                      ref={zipCodeRef}
                      type="text"
                      className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-start flex-col w-[100%]">
                  <label className="h-[30px] flex items-center">Notes </label>
                  <input
                    ref={notesRef}
                    type="text"
                    className="h-[60px] py-0 sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                  />
                </div>
              </div>

              <div className="lg:w-[100%] lg:h-[auto] w-[35%]">
                <div className="bg-[white] px-[5%] py-[3%] rounded-[2px] h-[100%] w-[100%]">
                  <div className="w-[100%]">
                    <p className="font-[FahKwang] pb-[3%] text-[20px]">
                      CART ITEMS
                    </p>
                  </div>
                  <div className="overflow-auto h-[350px] scrollbar-hidden">
                    {cartItems.product?.map((prodInfo) => (
                      <div
                        key={prodInfo.pivot.size_id}
                        className="border-b-[1px] h-[130px] border-[#bbbbbb] flex justify-between items-center"
                      >
                        <div className="flex">
                          <div className="w-[80px] h-[100px]">
                            <img
                              src={`https://www.cosmo.global/laravel/api/storage/${prodInfo.media1}`}
                              className="h-[100%] w-[100%] object-contain"
                              alt=""
                            />
                          </div>
                          <div className="flex justify-center flex-col">
                            <p>{prodInfo.productName}</p>
                            <p>{prodInfo.pivot.size.size}</p>
                            {prodInfo.productSale && (
                              <p className=" text-[#E79E7F]">
                                {prodInfo.productSale}% OFF
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="font-[600]">
                            x{prodInfo.pivot.quantity}
                          </p>
                        </div>
                        <div>
                          <p className="font-[600]">
                            {prodInfo.pivot.productPrice *
                              currencyValue *
                              prodInfo.pivot.quantity}{" "}
                            {selectedCurrency}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="w-[100%] h-[150px] lg:h-[auto]">
                    <div className="flex justify-between items-center h-[50px]">
                      <p className="text-[15px]">SUBTOTAL</p>
                      <p className="font-[600]">
                        {subtotal * currencyValue} {selectedCurrency}
                      </p>
                    </div>
                    <div className="flex justify-between items-center h-[50px]">
                      <p className="text-[15px]">SHIPPING FEE</p>
                      <p className="font-[600]">
                        {shippingFee * currencyValue} {selectedCurrency}
                      </p>
                    </div>
                    <div className="border-t-[1px] border-[#bbbbbb] flex justify-between items-center h-[50px]">
                      <div className="flex justify-between items-center w-[150px]">
                        <p className="text-[15px]">TOTAL</p>
                        <div className="w-[90px]">
                          <img
                            src="https://www.netcommercepay.com/logo/NCseal_M.gif"
                            alt="NC Seal"
                          />
                        </div>
                      </div>
                      <p className="font-[600]">
                        {total * currencyValue} {selectedCurrency}
                      </p>
                    </div>
                    <div className="w-[100%] h-[80px] flex justify-between items-end">
                      <button
                        className="w-[48%] h-[50px]  hover:bg-[#2f4672] bg-[#676f98] font-[FahKwang] hover:text-[#E79E7F] text-white text-[1vw] xl:text-[15px]"
                        type="submit"
                        value="online"
                      >
                        ONLINE PAYMENT
                      </button>
                      <button
                        className="w-[48%] h-[50px]  hover:bg-[#2f4672] bg-[#676f98] font-[FahKwang] hover:text-[#E79E7F] text-white text-[1vw] xl:text-[15px]"
                        type="submit"
                        value="COD"
                        disabled={orderloading}
                      >
                        {orderloading ? "Loading..." : "CASH ON DELIVERY"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
