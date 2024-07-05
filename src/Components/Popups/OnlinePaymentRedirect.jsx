import React, { useEffect } from 'react'

import Loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

function OnlinePaymentRedirect() {
    const navigate = useNavigate();
    
    const { orderId } = useParams();
    useEffect(()=>{
        checkOnlinePaymentStatus()
        
    },[orderId])

    const checkOnlinePaymentStatus=async()=>{
        // const apiUrl = `https://creditlibanais-netcommerce.gateway.mastercard.com/api/rest/version/75/merchant/TEST06107600/order/${orderId}`;
      
        // const username = "merchant.TEST06107600";
        // const password = "1c04f257c60207b0b17047151e611fd5";
        // const credentials = `${username}:${password}`;
        // const encodedCredentials = btoa(credentials);
    
        // const headers = {
        //   Authorization: `Basic ${encodedCredentials}`,
        //   "Content-Type": "application/json",
        //   Accept: "application/json",
        //   "Cache-Control": "no-cache",
        // };
        //   const response = await axios.get(apiUrl, { headers });
  
    // if (response.data.result==="SUCCESS" && response.data.status==="CAPTURED" ){
    
        await axios.post(
          `https://www.cosmo.global/laravel/api/decreaseProduct/${orderId}`
        );

        await sendConfirmationEmail(orderId);
       
    // }
   

      }

      const sendConfirmationEmail = async (orderId) => {
        try {
          const res = await axios.get(`https://www.cosmo.global/laravel/api/order/${orderId}`);
          const orderInfo = res.data.message;
      
          if (!orderInfo) {
            throw new Error("Order information is not available.");
          }

          await axios.post("https://www.cosmo.global/laravel/api/payment", {
            paymentMethod: "NetCommerce",
            status: "Complete",
            total:orderInfo.totalAmount,
            order_id: orderId,
          });
      
      
          const cart = await axios.get(
            `https://www.cosmo.global/laravel/api/cartItems-checkout/${orderInfo.cart_id}`
          );
          const cartItems = cart.data;
        
      
          if (!cartItems) {
            throw new Error("Cart items information is not available.");
          }
      
          const emailInfo = {
            orderId,
            email: orderInfo.email,
            subtotal: orderInfo.totalAmount - orderInfo.shippingFee,
            shippingFee: orderInfo.shippingFee,
            total: orderInfo.totalAmount,
            note: orderInfo.note,
            address: orderInfo.address,
            firstName: orderInfo.firstName,
            lastName: orderInfo.lastName,
            phoneNumber: orderInfo.phoneNumber,
            region: orderInfo.region,
            city: orderInfo.city,
            countryName: orderInfo.shipping_country_id,
            zipCode: orderInfo.zipCode,
            apartment: orderInfo.apartment,
            product: cartItems.product?.map((item) => ({
              productName: item.productName,
              size: item.pivot.size.size,
              quantity: item.pivot.quantity,
              price: item.pivot.productPrice,
              productSKU: item.productSKU,
              media1: item.media1,
            })) || [],
          };
      
           await axios.post(
            "https://www.cosmo.global/laravel/api/orderConfirmation",
            emailInfo
          );
           navigateToThankYou()
      
          
        } catch (error) {
          console.error("Error fetching order data:", error);
        }
      };
      const navigateToThankYou=()=>{
        navigate(`/order-successful/${orderId}`);
      }
      
      


  return (
    <div className='text-[18px] md:text-[15px] gap-[5%] h-[70vh] w-[100%] flex  flex-col justify-center items-center'>
      <img className="w-[50px] h-[110px]" src={Loader} alt="parrot-loader"></img>
      <p className='w-[400px] md:w-[100%] md:p-[5%] text-center'>Please do not close this tab, you will be automatically redirected to the website shortly. </p>
      <p><strong> Thank you for your patience.</strong></p>
  </div>
  )
}

export default OnlinePaymentRedirect