import React, { useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";

function FAQ() {
  const data = [
    {
      id: 1,
      question: "How do I order and Pay?",
      answer1:
        "No, you don’t need to create an account to be able to shop on the official cosmoleb.com website.",
      answer2:
        "You just enter the website; add an item/several items to your bag; click on the bag icon on the upper-right corner of the page; verify your pick(s); proceed to checkout; enter your shipping details; proceed to payment details; confirm your order and you’re done!",
    },
    {
      id: 2,
      question: "How do I order and Pay?",
      answer1:
        "No, you don’t need to create an account to be able to shop on the official cosmoleb.com website.",
      answer2:
        "You just enter the website; add an item/several items to your bag; click on the bag icon on the upper-right corner of the page; verify your pick(s); proceed to checkout; enter your shipping details; proceed to payment details; confirm your order and you’re done!",
    },
    {
      id: 3,
      question: "How do I order and Pay?",
      answer1:
        "No, you don’t need to create an account to be able to shop on the official cosmoleb.com website.",
      answer2:
        "You just enter the website; add an item/several items to your bag; click on the bag icon on the upper-right corner of the page; verify your pick(s); proceed to checkout; enter your shipping details; proceed to payment details; confirm your order and you’re done!",
    },
  ];

  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS
  const [openFaqs, setOpenFaqs] = useState(Array(data.length).fill(false));

  const toggleFaq = (index) => {
    setOpenFaqs((prevOpenFaqs) => {
      const newOpenFaqs = [...prevOpenFaqs];
      newOpenFaqs[index] = !newOpenFaqs[index];
      return newOpenFaqs;
    });
  };

  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS
  //GOOGLE THIS

  return (
    <div className="w-[100%] px-[5%] h-[auto] lg:py-[2%] pt-[2%] md:pt-[5%] font-[FrutigerLTCom-Roman]">
      <div className="px-[2%]">
        <h1 className="text-[50px] font-[FahKwang] lg:text-[40px] md:text-[23px]">
          FAQ
        </h1>
        {data.map((dataInfo, index) => (
          <div key={dataInfo.id} className="text-[18px] md:text-[15px] h-[auto] pb-[1%]">
            <div
              //GOOGLE THIS
              //GOOGLE THIS
              //GOOGLE THIS
              //GOOGLE THIS
              //GOOGLE THIS
              onClick={() => toggleFaq(index)}
              className={` h-[50px] flex items-center justify-between px-[2%] ${
                dataInfo.id % 2 === 0 ? "bg-[#dfdfdf]" : "bg-[#c0c0c0]"
              }`}
            >
              <p className="uppercase">{dataInfo.question}</p>
              {openFaqs[index] ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </div>
            {openFaqs[index] && (
              <div className=" flex-col flex justify-center">
                <p className="py-[2%]">{dataInfo.answer1}</p>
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
