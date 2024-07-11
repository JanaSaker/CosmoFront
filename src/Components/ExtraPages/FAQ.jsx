import React, { useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";

function FAQ() {
  const data = [
    {
      id: 1,
      question: "1-How do I order and Pay?",
      answer1: (
        <>
          Please refer to the section <Link className="text-[#E79E7F] cursor-pointer" to="/payment-policy">Orders & Payments</Link> for information.
        </>
      ),
    },
    {
      id: 2,
      question: "2-DO I NEED TO SET UP AN ACCOUNT TO PLACE AN ORDER?",
        answer1: (
          <>
            No, you don't need to create an account to be able to shop on the official<Link className="text-[#E79E7F] cursor-pointer" to="/"> cosmoleb.com </Link>website.
          </>
        ),
        answer2:
        "You just enter the website; add an item/several items to your bag; click on the bag icon on the upper-right corner of the page; verify your pick(s); proceed to checkout; enter your shipping details; proceed to payment details; confirm your order and you're done!",
    },
    {
      id: 3,
      question: "3-IS MY PERSONAL INFORMATION KEPT PRIVATE?",
      answer1: (
        <>
          Please be assured that your personal information is kept private and confidential and at no point will we sell it to a third party for marketing purposes. For more information, please read our <Link className="text-[#E79E7F] cursor-pointer" to="/privacy-policy">Privacy Policy </Link>published on our website in full.
        </>
      ),
    },
    {
      id: 4,
      question: "4-I FORGOT MY PASSWORD - WHAT SHOULD I DO?",
      answer1: (
        <>
          To re-set your password, follow the <span className="text-[#E79E7F]" >“FORGOT PASSWORD”</span> instructions on the<Link className="text-[#E79E7F] cursor-pointer" to="/login"> LOG IN </Link>page.  Please note, for security reasons we are unable to send your old password via email.
        </>
      ),
    },
    {
      id: 5,
      question: '5-WHAT IS THE SHIPPING & DELIVERY POLICY?',
      answer1: (
        <>
          Please refer to section <Link className="text-[#E79E7F] cursor-pointer" to="/shipping-policy"> Shipping & Delivery </Link> for information.
        </>
      ),
      
    },
    {
      id: 6,
      question: '6-WHICH COUNTRIES DOES COSMO SHIP TO?',
      answer1: (
        <>
         We ship our products worldwide. If you have any concern regarding a shipping destination, please contact <a href="mailto:customercare@cosmoleb.com" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>customercare@cosmoleb.com</a>.
        </>
      ),
      
    },
    {
      id: 7,
      question: '7-DOES COSMO SHIP TO MULTIPLE ADDRESSES?',
      answer1:'We are only able to deliver to one address per order. If you would like to send your purchases to multiple addresses, we suggest that you place a separate order for each destination. Once your order has been dispatched, we are unable to redirect your delivery to another address.'
      
    },
    {
      id: 8,
      question: '8-CAN I AMEND MY ORDER ONCE IT HAS BEEN PLACED?',
      answer1: (
        <>
        We can amend your order or change your billing and shipping details only before your purchase has been prepared for dispatch. However, we are unable to combine orders or add new pieces to an existing order; once it has been placed, you will need to place a new order to add changes. If you need to make any amendments, please call customer care on <a href="tel:+96171660774" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>+961 71 660 774</a> or contact us on <a href="mailto:customercare@cosmoleb.com" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>customercare@cosmoleb.com</a>.
        </>
      ),
      
    },
   
    {
      id: 9,
      question: '9-WHAT IS THE EXCHANGES & RETURNS POLICY?',
      answer1: (
        <>
          Please refer to section <Link className="text-[#E79E7F] cursor-pointer" to="/exchange-policy"> Exchanges & Returns</Link> for information.
        </>
      ),
      
    },
    {
      id: 10,
      question: '10-WHAT DO I DO IF I RECEIVE A FAULTY ITEM IN MY ORDER?',
      answer1: (
        <>
         As soon as you discover a fault, please contact us at <a href="mailto:customercare@cosmoleb.com" className='underline underline-offset-2 cursor-pointer hover:text-[#E79E7F]'>customercare@cosmoleb.com</a> so we can get this sorted for you..
        </>
      ),
      
    },
    {
      id: 11,
      question: '11-WHAT HAPPENS IF A TRANSACTION ERROR OCCURS?',
      answer1:'In the event that transaction error has occurred while making the payment, a refund in most cases will be issued to the same credit card you used for the original purchase.'
      
    },
    {
      id: 12,
      question: '12-DO I HAVE TO PAY CUSTOMS?',
      answer1:"That depends on your countries' policies and regulations. Our shipping rates exclude custom fees."
      
    },
  ];

 
  const [openFaqs, setOpenFaqs] = useState(Array(data.length).fill(false));

  const toggleFaq = (index) => {
    setOpenFaqs((prevOpenFaqs) => {
      const newOpenFaqs = [...prevOpenFaqs];
      newOpenFaqs[index] = !newOpenFaqs[index];
      return newOpenFaqs;
    });
  };


  return (
    <div className="w-[100%] px-[5%] h-[auto] lg:py-[2%] pt-[2%] md:pt-[5%] font-[FrutigerLTCom-Roman]">
      <div className="px-[2%]">
        <h1 className="text-[40px] font-[FahKwang] lg:text-[40px] md:text-[23px]">
          FAQ
        </h1>
        {data.map((dataInfo, index) => (
          <div key={dataInfo.id} className="text-[18px] md:text-[15px] h-[auto] pb-[1%]">
            <div
             
              onClick={() => toggleFaq(index)}
              className={` h-[50px] flex items-center cursor-pointer justify-between px-[2%] ${
                dataInfo.id % 2 === 0 ? "bg-[#dfdfdf]" : "bg-[#cac7c7]"
              }`}
            >
              <p className="uppercase">{dataInfo.question}</p>
              {openFaqs[index] ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </div>
            {openFaqs[index] && (
              <div className=" flex-col flex justify-center text-[15px]">
                <p className="py-[1%]">{dataInfo.answer1}</p>
                <p>{dataInfo.answer2}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
