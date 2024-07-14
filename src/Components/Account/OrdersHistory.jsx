import React, { useEffect, useState } from "react";
import DashboardMenu from "./DashboardMenu";
import { Link } from "react-router-dom";
import axios from "axios";
import { useQuery } from "react-query";
import Loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";

function OrdersHistory() {
  const [activeTab, setActiveTab] = useState(() => {
    // Initialize with stored value or default to "ongoing"
    return localStorage.getItem("activeTab") || "ongoing";
  });

  const PREFIX_LENGTH = 250;
  const SUFFIX_LENGTH = 8;

  const extractUserId = (obfuscatedUserId) => {
    return obfuscatedUserId.slice(
      PREFIX_LENGTH,
      obfuscatedUserId.length - SUFFIX_LENGTH
    );
  };

  const obfuscatedUser = localStorage.getItem("clientInfo");
  const userId = obfuscatedUser ? extractUserId(obfuscatedUser) : null;

  const {
    data: orders,
    isLoading,
    isError,
  } = useQuery("orders", async () => {
    const res = await axios.get(
      `https://www.cosmo.global/laravel/api/user-orders/${userId}`
    );
    return res.data.orders;
  });

  useEffect(() => {
    // Store activeTab in localStorage whenever it changes
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const filteredOrders =
    orders?.filter((order) =>
      activeTab === "ongoing"
        ? order.status === "Order Placed"
        : order.status === "Delivered"
    ) || [];

  if (isError) return <div>Error fetching data</div>;

  return (
    <div className="p-[2%] h-[auto] font-[FrutigerLTCom-Roman]">
      <h1 className="text-[40px] font-[FahKwang] md:text-[25px] md:py-[5%] pb-[2%]">
        MY PROFILE
      </h1>
      <div className="flex lg:flex-col gap-[2%] items-start">
        <DashboardMenu />
        <div className="bg-white px-[2%] w-[70%] pb-[2%] lg:w-[100%]">
          <div className="flex gap-[1%] flex-col">
            <p className="h-[40px] flex items-end">
              <strong>My Orders</strong>
            </p>
            <div className="border-b-[1px] h-[50px] flex items-center ">
              <Link
                to="#"
                className={`w-[150px] text-center h-[100%] hover:text-[#0d0d61] flex justify-center items-center ${
                  activeTab === "ongoing"
                    ? "text-[#0d0d61] border-b-[2px] border-[#0d0d61]"
                    : "border-b-[1px] border-green"
                }`}
                onClick={() => setActiveTab("ongoing")}
              >
                Ongoing
              </Link>
              <Link
                to="#"
                className={`w-[150px] text-center h-[100%] hover:text-[#0d0d61] flex justify-center items-center ${
                  activeTab === "delivered"
                    ? "text-[#0d0d61] border-b-[2px] border-[#0d0d61]"
                    : "border-b-[1px] border-green"
                }`}
                onClick={() => setActiveTab("delivered")}
              >
                Delivered
              </Link>
            </div>
            {isLoading && (
              <div className="h-[400px] flex justify-center items-center">
                <svg className="circular-loader" viewBox="25 25 50 50">
                  <circle r="20" cy="50" cx="50"></circle>
                </svg>
              </div>
            )}
            {!isLoading && filteredOrders.length === 0 && (
              <div className="h-[400px] flex justify-center items-center">
                <p>You have no orders yet.</p>
              </div>
            )}
            {!isLoading &&
              filteredOrders.length > 0 &&
              filteredOrders.map((order) => (
                <div key={order.id} className="mt-[2%] p-[2%] border-[1px]">
                  <div className="flex justify-between">
                    <div>
                      <p>
                        <strong>Order ID: {order.id}</strong>
                      </p>
                      <p className="pb-[1%]">
                        Order date:{" "}
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      {order.status === "Delivered" ? (
                        <p className="h-[30px] w-[100px] flex justify-center items-center bg-[#95c09592] text-[#49b349]">
                          Delivered
                        </p>
                      ) : (
                        <p className="text-[#f16d6d] h-[30px] w-[100px] flex justify-center items-center bg-[#f35e5e77]">
                          Ongoing
                        </p>
                      )}
                    </div>
                  </div>
                  {order.cart.product.map((product) => (
                    <div
                      key={product.sizeDetails.id}
                      className="h-[150px] border-b-[1px] w-[100%] flex justify-between items-center mt-[1%]"
                    >
                      <div className="lg:w-[auto] flex justify-start gap-[2%] items-center w-[30%]">
                        <img
                          src={`https://www.cosmo.global/laravel/api/storage/${product.media1}`}
                          alt={product.productName}
                          className="md:h-[100px] md:w-[70px] h-[120px] w-[90px]"
                        />
                        <div>
                          <p>{product.productName}</p>
                          <p>{product.sizeDetails.size}</p>
                          <p>
                            {product.productSale ? (
                              `${product.productSale}% off`
                            ) : (
                              <></>
                            )}
                          </p>
                        </div>
                      </div>
                      <p>x {product.pivot.quantity}</p>
                      <p>{product.pivot.productPrice} USD</p>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrdersHistory;
