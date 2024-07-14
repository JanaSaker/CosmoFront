import React, { useState, useEffect } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-number-input";
import axios from "axios";
import Loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";

function Checkout() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState("");
  const [subtotal, setSubtotal] = useState("");
  const [shippingFee, setShippingFee] = useState("");
  const [currencyValue, setCurrencyValue] = useState(1);
  const [selectedCurrency, setSelectedCurrency] = useState(
    localStorage.getItem("selectedCurrency") || ""
  );
  const [getCountry, setGetCountry] = useState(
    JSON.parse(localStorage.getItem("country")) || {}
  );
  const [configureId, setConfigureId] = useState("");
  const [orderloading, setOrderLoading] = useState(false);
  const [userAddress, setUserAddress] = useState({});
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [notes, setNotes] = useState("");
  const [loadingUserInfo, setLoadingUserInfo] = useState(false);
  const [onlineLoading, setOnlineLoading] = useState(false);
  const navigate = useNavigate();
  const [loadCartItems, setLoadCartItems] = useState(false);
  const PREFIX_LENGTH = 250;
  const SUFFIX_LENGTH = 8;

  // Function to extract userId and cartId
  const extractId = (obfuscatedId) => {
    return obfuscatedId.slice(
      PREFIX_LENGTH,
      obfuscatedId.length - SUFFIX_LENGTH
    );
  };

  const obfuscatedUser = localStorage.getItem("clientInfo");
  const user = obfuscatedUser ? extractId(obfuscatedUser) : null;

  const obfuscatedCart = localStorage.getItem("cartInfo");
  const carthidden = obfuscatedCart ? extractId(obfuscatedCart) : null;
  // Function to extract userId and cartId

  // Fetching user's and guest's cart items
  const getProductsInCart = async () => {
    setLoadCartItems(true);
    try {
      const res = await axios.get(
        `https://www.cosmo.global/laravel/api/cartItems-checkout/${carthidden}`
      );
      setCartItems(res.data);
      setTotal(res.data.total);
      setSubtotal(res.data.subtotal);
      setShippingFee(res.data.shippingFee);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    }
    setLoadCartItems(false);
  };

  useEffect(() => {
    getProductsInCart();
  }, []);
  // Fetching user's and guest's cart items

  // Fetching currency value when selecting a new currency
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
  // Fetching currency value when selecting a new currency

  // Function to handle form submission for COD and online payment
  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      firstName,
      lastName,
      email,
      phoneNumber,
      address,
      apartment,
      city,
      region,
      zipCode,
      note: notes,
      shippingFee,
      status: "Order Placed",
      totalAmount: total,
      currency: selectedCurrency,
      currencyRate: currencyValue,
      cart_id: carthidden,
      shipping_country_id: getCountry.id,
      user_auth_id: user,
    };

    const buttonValue = event.nativeEvent.submitter.value;

    if (buttonValue === "online") {
      initiateCheckoutUserOnline(data);
    } else if (buttonValue === "COD") {
      try {
        setOrderLoading(true);

        const res = await axios.post(
          "https://www.cosmo.global/laravel/api/order",
          data
        );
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
        setOrderLoading(false);
      }
    }
  };

  // Function to send confirmation email
  const sendConfirmationEmail = async (orderId) => {
    const emailInfo = {
      orderId,
      email,
      subtotal,
      shippingFee,
      total,
      note: notes,
      address,
      firstName,
      lastName,
      phoneNumber,
      region,
      city,
      countryName: getCountry.name,
      zipCode,
      apartment,
      product: cartItems.product?.map((item) => ({
        productName: item.productName,
        size: item.pivot.size.size,
        quantity: item.pivot.quantity,
        price: item.pivot.productPrice,
        productSKU: item.productSKU,
        media1: item.media1,
      })),
    };

    try {
      await axios.post(
        "https://www.cosmo.global/laravel/api/orderConfirmation",
        emailInfo
      );
    } catch (error) {
      console.error("Error sending confirmation email:", error);
    }
  };

  // Function to fetch user address when logged in
  const fetchUserAddress = async () => {
    try {
      setLoadingUserInfo(true);
      const res = await axios.get(
        `https://www.cosmo.global/laravel/api/user-address/${user}`
      );
      setUserAddress(res.data.user);
    } catch (error) {
      console.error("Error fetching user address:", error);
    }
    setLoadingUserInfo(false);
  };

  // Fill address fields if user address exists
  const fillAddressFields = () => {
    if (userAddress) {
      setFirstName(userAddress.FirstName || "");
      setLastName(userAddress.LastName || "");
      setEmail(userAddress.Email || "");
      setPhoneNumber(userAddress.phone_number || "");
      setAddress(userAddress.address || "");
      setApartment(userAddress.apartment || "");
      setCity(userAddress.city || "");
      setRegion(userAddress.region || "");
      setZipCode(userAddress.zip_code || "");
    }
  };

  useEffect(() => {
    fillAddressFields();
  }, [userAddress]);
  // Fill address fields if user address exists

  // To fetch User Address When Logged In

  //Online Payment
  const initiateCheckoutUserOnline = async () => {
    setOnlineLoading(true);
    const data = {
      email,
      subtotal,
      shippingFee,
      total,
      note: notes,
      address,
      firstName,
      lastName,
      phoneNumber,
      region,
      city,
      countryName: getCountry.name,
      zipCode,
      apartment,
      shippingFee,
      status: "processing",
      totalAmount: total,
      currency: selectedCurrency,
      currencyRate: currencyValue,
      cart_id: carthidden,
      shipping_country_id: getCountry.id,
      user_auth_id: user,
    };
    const res = await axios.post(
      "https://www.cosmo.global/laravel/api/order",
      data
    );
    const orderId = res.data.order.id;
    const apiUrl = "https://www.cosmo.global/laravel/api/initiate-checkout";
    const requestData = {
      orderId,
      email,
      subtotal,
      shippingFee,
      total,
      note: notes,
      address,
      firstName,
      lastName,
      phoneNumber,
      region,
      city,
      countryName: getCountry.name,
      zipCode,
      apartment,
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

    try {
      const response = await axios.post(apiUrl, requestData, { headers });
      const test = response.data.session;
      setConfigureId(test);
    } catch (error) {
      console.error("Error during Creating Checkout:", error);
    }
    setOnlineLoading(false);
  };

  if (configureId.updateStatus === "SUCCESS") {
    window.Checkout.configure({
      session: {
        id: configureId.id,
        version: configureId.version,
      },
    });
    window.Checkout.showPaymentPage();
  }

  //Online Payment

  return (
    <>
      {orderloading || onlineLoading ? (
        <div className="text-[18px] md:text-[15px] gap-[5%] h-[70vh] w-[100%] flex  flex-col justify-center items-center">
          <img
            className="w-[50px] h-[110px]"
            src={Loader}
            alt="parrot-loader"
          ></img>
          <p className="w-[400px] md:w-[100%] md:p-[5%] text-center">
            Please do not close this tab, we are processing your order.{" "}
          </p>
          <p>
            <strong> Thank you for your patience.</strong>
          </p>
        </div>
      ) : (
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
                <button
                  onClick={fetchUserAddress}
                  className="border-none mb-[1%] pl-[0.5%] underline hover:text-[#E79E7F]"
                >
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
                  onSubmit={handleSubmit}
                >
                  <div className="bg-[white] px-[5%] py-[2%] relative rounded-[2px] h-[auto] w-[55%] lg:w-[100%]">
                    <div className="pb-[1%] w-[100%]">
                      <p className="font-[FahKwang] text-[20px]">
                        SHIPPING ADDRESS
                      </p>
                      {loadingUserInfo && (
                        <div className=" absolute w-[82%] lg:w-[90%] lg:h-[95%] h-[90%] bg-[#8080802a] flex justify-center items-center">
                          <svg
                            className="circular-loader"
                            viewBox="25 25 50 50"
                          >
                            <circle r="20" cy="50" cx="50"></circle>
                          </svg>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between w-[100%]">
                      <div className="flex justify-start flex-col w-[49%]">
                        <label className="h-[30px] flex items-center">
                          First Name{" "}
                          <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                        </label>
                        <input
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          type="text"
                          className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                          required
                        />
                      </div>
                      <div className="flex justify-start flex-col w-[49%]">
                        <label className="h-[30px] flex items-center">
                          Last Name{" "}
                          <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                        </label>
                        <input
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          type="text"
                          className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex justify-between w-[100%]">
                      <div className="flex justify-start flex-col w-[49%]">
                        <label className="h-[30px] flex items-center">
                          Email
                          <span className="text-[#E79E7F]  mt-[-1%]">
                            {" "}
                            *
                          </span>{" "}
                        </label>
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          type="email"
                          className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                          required
                        />
                      </div>
                      <div className="w-[49%]">
                        <label className="h-[30px] flex items-center">
                          Phone Number{" "}
                          <span className="text-[#E79E7F] mt-[-1%]">*</span>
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
                      <label className="h-[30px] flex items-center">
                        Address{" "}
                        <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                      </label>
                      <input
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        type="text"
                        className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                        required
                      />
                    </div>
                    <div className="flex justify-start flex-col w-[100%]">
                      <label className="h-[30px] flex items-center">
                        Apartment{" "}
                        <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                      </label>
                      <input
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        type="text"
                        className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                        required
                      />
                    </div>
                    <div className="flex justify-start flex-col w-[100%]">
                      <label className="h-[30px] flex items-center">
                        City <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                      </label>
                      <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        type="text"
                        className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                        required
                      />
                    </div>
                    <div className="flex justify-start flex-col w-[100%]">
                      <label className="h-[30px] flex items-center">
                        Region{" "}
                        <span className="text-[#E79E7F]  mt-[-1%]">*</span>{" "}
                      </label>
                      <input
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        type="text"
                        className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                        required
                      />
                    </div>
                    <div className="flex justify-between w-[100%]">
                      <div className="flex justify-start flex-col w-[65%]">
                        <label className="h-[30px] flex items-center">
                          Country{" "}
                          <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                        </label>
                        <div className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px] bg-[#E8F0FE]">
                          {getCountry.name}
                        </div>
                      </div>
                      <div className="flex justify-start flex-col w-[33%]">
                        <label className="h-[30px] flex items-center">
                          Zip Code{" "}
                          <span className="text-[#E79E7F]  mt-[-1%]">*</span>
                        </label>
                        <input
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          type="text"
                          className="h-[40px] sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex justify-start flex-col w-[100%]">
                      <label className="h-[30px] flex items-center">
                        Notes{" "}
                      </label>
                      <input
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        type="text"
                        className="h-[60px] py-0 sm:h-[30px] p-[2%] border-[1px] border-[black] rounded-[2px]"
                      />
                    </div>
                  </div>

                  <div className="lg:w-[100%] lg:h-[auto] w-[35%] relative">
                    {loadCartItems && (
                      <div className="w-[100%] px-[1%] flex justify-center items-center h-[90%] bg-[#a5a5a554] top-[10%] absolute">
                        <svg className="circular-loader" viewBox="25 25 50 50">
                          <circle r="20" cy="50" cx="50"></circle>
                        </svg>
                      </div>
                    )}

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
                            className="border-b-[1px] h-[130px] border-[#e0e0e054] flex justify-between items-center"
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
                                {(
                                  prodInfo.pivot.productPrice *
                                  currencyValue *
                                  prodInfo.pivot.quantity
                                ).toFixed(2)}{" "}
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
                            {(subtotal * currencyValue).toFixed(2)}{" "}
                            {selectedCurrency}
                          </p>
                        </div>
                        <div className="flex justify-between items-center h-[50px]">
                          <p className="text-[15px]">SHIPPING FEE</p>
                          <p className="font-[600]">
                            {(shippingFee * currencyValue).toFixed(2)}{" "}
                            {selectedCurrency}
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
                            {(total * currencyValue).toFixed(2)}{" "}
                            {selectedCurrency}
                          </p>
                        </div>
                        <div className="w-[100%] h-[80px] flex justify-between items-end">
                          <button
                            className="w-[48%] h-[50px]  hover:bg-[#2f4672] bg-[#676f98] font-[FahKwang] hover:text-[#E79E7F] text-white text-[1vw] xl:text-[15px]"
                            type="submit"
                            value="online"
                            disabled={orderloading || onlineLoading}
                          >
                            {onlineLoading ? "Loading..." : "ONLINE PAYMENT"}
                          </button>
                          {getCountry.id === 109 ? (
                            <button
                              className="w-[48%] h-[50px]  hover:bg-[#2f4672] bg-[#676f98] font-[FahKwang] hover:text-[#E79E7F] text-white text-[1vw] xl:text-[15px]"
                              type="submit"
                              value="COD"
                              disabled={orderloading || onlineLoading}
                            >
                              {orderloading ? "Loading..." : "CASH ON DELIVERY"}
                            </button>
                          ) : (
                            <div className="w-[48%] h-[50px] flex justify-center items-center  bg-[#878888] font-[FahKwang] text-white text-[1vw] xl:text-[15px]">
                              CASH ON DELIVERY{" "}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Checkout;
