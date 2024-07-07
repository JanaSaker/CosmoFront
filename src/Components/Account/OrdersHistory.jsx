import React, { useState } from "react";
import DashboardMenu from "./DashboardMenu";
import { Link } from "react-router-dom";

function OrdersHistory() {
  const [activeTab, setActiveTab] = useState("ongoing");

  return (
    <div className="p-[2%] h-[100vh] font-[FrutigerLTCom-Roman]">
      <h1 className="text-[40px] font-[FahKwang] md:text-[25px] md:py-[5%] pb-[2%]">
        MY PROFILE
      </h1>
      <div className="flex gap-[2%] items-start">
        <DashboardMenu />

        <div className="bg-white px-[2%] w-[70%] pb-[2%]">
          <div className="flex gap-[1%] flex-col">
            <p className="h-[40px] flex items-end">
              <strong>My Orders</strong>
            </p>

            <div className="border-b-[1px] h-[50px] flex items-center">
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
                className={`w-[150px] text-center h-[100%] hover:text-[#0d0d61]  flex justify-center items-center ${
                  activeTab === "delivered"
                    ? "text-[#0d0d61] border-b-[2px] border-[#0d0d61]"
                    : "border-b-[1px] border-green"
                }`}
                onClick={() => setActiveTab("delivered")}
              >
                Delivered
              </Link>
            </div>
            <div className="border-[1px] border-[green] mt-[2%] h-[500px] p-[2%]">
              <div className="border-[1px] border-[yellow] flex justify-between">
                <div className="border-[1px] border-[orange]">
                  <p>
                    <strong>Order ID:09090909090</strong>
                  </p>
                  <p className="pb-[1%]">Order date: Jun 2, 2024</p>
                </div>
                <div className=" text-[#f16d6d] bg-[#f35e5e77] h-[30px] w-[100px] flex justify-center items-center">
                  <p>Ongoing</p>
                </div>
              </div>

              <div className="h-[150px] w-[100%] border-[1px] border-[blue]">
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrdersHistory;
