import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useQuery } from "react-query";
import { Link } from "react-router-dom";
import logo from "../../images/Navbar/cosmo-logo.gif";
import { FaBarsStaggered } from "react-icons/fa6";
import { AiOutlineClose } from "react-icons/ai";
import cart from "../../images/Navbar/cart-new.png";
import account from "../../images/Navbar/account-new.png";
import { CartContext } from "../Cart/CartContext";
import Currency from "../Currency/Currency";
import AnnouncementBar from "../AnnouncementBar/AnnouncementBar";
import { useTranslation } from "react-i18next";
import { PiShoppingCartThin } from "react-icons/pi";
import { VscAccount } from "react-icons/vsc";
import { BsCart3 } from "react-icons/bs";

function Navbar() {
  const [showCollection, setShowCollection] = useState(false);
  const [showSales, setShowSales] = useState(false);
  const [showResCollection, setShowResCollection] = useState(false);
  const [showResSales, setShowResSales] = useState(false);
  const [hoveredDepartment, setHoveredDepartment] = useState(null);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [closeIcon, setCloseIcon] = useState(false);
  const { cartLength } = useContext(CartContext);
  const [t, i18n] = useTranslation("global");
  const Logged = localStorage.getItem("firstName");
   const selectedLang = localStorage.getItem("lang");
   const isArabic = localStorage.getItem("lang") === "ar";

  const getDepartmentName = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/all-departments?visibleForAll=1", {
                    params: { locale: selectedLang},
                }
      );
      return res.data.departments;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  };

  const getVisibleCollections = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/collections?visibleForAll=1", {
          params: { locale: selectedLang},
      }
      );
      return res.data.message;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  };

  const getVisibleSales = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/sales?saleVisible=1", {
          params: { locale: selectedLang},
      }
      );

      return res.data.message;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  };

  const { data: departments } = useQuery("allDepartments", getDepartmentName);
  const { data: collection } = useQuery("getCollection", getVisibleCollections);
  const { data: sales } = useQuery("getSales", getVisibleSales);

  const handleCollectionHover = () => {
    setShowCollection(true);
    setShowSales(false);
  };

  const handleCollectionLeave = () => {
    setShowCollection(false);
  };

  const handleSaleHover = () => {
    setShowSales(true);
    setShowCollection(false);
  };

  const handleSaleLeave = () => {
    setShowSales(false);
  };

  const handleResSaleClick = () => {
    setShowResSales(true);
    setShowResCollection(false);
  };

  const handleResCollectionClick = () => {
    setShowResSales(false);
    setShowResCollection(true);
  };

  const handleDepartmentHover = (departmentId) => {
    setHoveredDepartment(departmentId);
  };

  const handleDropdownHover = (departmentId) => {
    setHoveredDropdown(departmentId);
  };

  const handleHoverLeave = () => {
    setHoveredDepartment(null);
    setHoveredDropdown(null);
    setHoveredCategory(null);
  };

  const handleCategoryHover = (categoryId, departmentId) => {
    setHoveredCategory(categoryId);
    setHoveredDropdown(departmentId);
  };
  const handleOpenMenu = () => {
    setOpenMenu(true);
    setCloseIcon(true);
  };
  const handleCloseMenu = () => {
    setOpenMenu(false);
    setCloseIcon(false);
    setShowResSales(false);
    setShowResCollection(false);
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
     window.location.reload();
  };

  useEffect(() => {
    const selectedLang = localStorage.getItem("lang");
    if (selectedLang) {
      i18n.changeLanguage(selectedLang);
    }
  }, [i18n]);

  return (
    <>
    <div className="border-[1px] sticky top-0 z-50 w-[100%] ">
      <div
        className={`h-[80px] flex flex-wrap text-white justify-center items-center bg-[#082252] md:hidden ${
          isArabic ? "flex-row-reverse" : ""
        }`}
      >
        <Link
          to="/"
          className="w-[20%] h-[100%] border-[1px] flex justify-center items-center "
        >
          <img src={logo} alt="cosmo-logo" className="w-[150px]"></img>
        </Link>
        <div className="w-[15%]  text-[100%] lg:text-[12px] text-center flex justify-center items-center h-[100%] border-[1px]">
          <Link
            className={`w-full bg-red hover:text-[#E79E7F]  h-full flex justify-center items-center ${
              isArabic ? "text-[20px]" : ""
            }`}
            onMouseEnter={handleCollectionHover}
            onMouseLeave={handleCollectionLeave}
          >
            {t("navbar.ourCollection")}
          </Link>
          {showCollection && (
            <div
              className={`border-[1px] border-[black] lg:text-[12px] absolute z-[2] w-[15%] bg-white top-[80px] ${
                isArabic ? "text-[15px]" : ""
              }`}
              onMouseEnter={handleCollectionHover}
              onMouseLeave={handleCollectionLeave}
            >
              {collection &&
                collection.map((collections, index) => (
                  <div
                    key={collections.id}
                    className="flex justify-center items-center flex-col  h-[40px] text-black "
                  >
                    {collections.products_count &&
                    collections.products_count > 0 ? (
                      <Link
                        to={`/collection/${collections.id}`}
                        className={` w-[70%] hover:font-[600] xl:w-[100%] lg:text-[1.5vw] text-center p-[2%] h-[100%] flex justify-center items-center font-[FahKwang] ${
                          index !== collection.length - 1
                            ? "border-b-[1px] border-b-[black]"
                            : ""
                        }`}
                      >
                        {collections.collectionName}
                      </Link>
                    ) : (
                      <p> {collections.collectionName}</p>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>

        {departments &&
          departments.map((department) => (
            <div
              key={department.id}
              onMouseEnter={() => handleDepartmentHover(department.id)}
              onMouseLeave={handleHoverLeave}
              className={`w-[15%] text-[100%] lg:text-[12px] text-center flex justify-center items-center h-[100%] border-[1px] hover:text-[#E79E7F] ${
                isArabic ? "text-[15px]" : ""
              }`}
            >
              <Link className={`${isArabic ? "text-[20px]" : ""}`}>
                {department.departmentName}
              </Link>
              {(hoveredDepartment === department.id ||
                hoveredDropdown === department.id) &&
                department.categories && (
                  <div
                    onMouseEnter={() => handleDropdownHover(department.id)}
                    onMouseLeave={handleHoverLeave}
                    className=" absolute top-[80px] w-[15%] h-[75vh] z-[2]"
                  >
                    <div className="border-black bg-white border-[1px]">
                      {department.categories.map((category, index) => (
                        <div
                          key={category.id}
                          className=" flex justify-center items-center flex-col "
                          onMouseEnter={() =>
                            handleCategoryHover(category.id, department.id)
                          }
                        >
                          {category.products_count &&
                          category.products_count > 0 ? (
                            <Link
                              to={`/category/products/${category.id}`}
                              className={` w-[70%] border-b-[1px] flex justify-center items-center  font-[FahKwang] hover:font-[900] bg-white h-[40px] border-b-${
                                index !== department.categories.length - 1
                                  ? "[black]"
                                  : "none"
                              } px-4 py-2 text-black ${
                                hoveredCategory === category.id
                                  ? "font-bold border-b-[white]"
                                  : ""
                              }`}
                            >
                              {category.categoryName}
                            </Link>
                          ) : (
                            <div
                              className={` w-[70%] border-b-[1px] flex justify-center items-center  font-[FahKwang] hover:font-[900] bg-white h-[40px] border-b-${
                                index !== department.categories.length - 1
                                  ? "[black]"
                                  : "none"
                              } px-4 py-2 text-black ${
                                hoveredCategory === category.id
                                  ? "font-bold border-b-[white]"
                                  : ""
                              }`}
                            >
                              {category.categoryName}
                            </div>
                          )}

                          {hoveredCategory === category.id &&
                            category.subcategories && (
                              <div className="flex justify-center w-[70%] h-[fit-content] items-center flex-col px-[5%] border-b-[black] pb-[5%] border-b-[1px] ">
                                {category.subcategories.map((subcategory) =>
                                  subcategory.products_count &&
                                  subcategory.products_count > 0 ? (
                                    <Link
                                      to={`/subcategory/products/${subcategory.id}`}
                                      key={subcategory.id}
                                      className="px-4 py-[0] text-[#a6a6a6] font-[100]  font-[FahKwang] hover:font-[900]"
                                    >
                                      {subcategory.subcategoryName}
                                    </Link>
                                  ) : (
                                    <div
                                      key={subcategory.id}
                                      className="px-4 py-[0] text-[#a6a6a6] font-[100] font-[FahKwang]"
                                    >
                                      {subcategory.subcategoryName}
                                    </div>
                                  )
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          ))}
        <div
          className={`w-[15%]  text-[100%] lg:text-[12px] text-center flex justify-center items-center h-[100%] border-[1px] ${
            isArabic ? "text-[20px] lg:text-[20px]" : ""
          }`}
        >
          <Link
            className="w-[100%]  hover:text-[#E79E7F] h-[100%] flex justify-center items-center"
            onMouseEnter={handleSaleHover}
            onMouseLeave={handleSaleLeave}
          >
            {t("navbar.sales")}
          </Link>
          {showSales && (
            <div
              className={`border-[1px] border-[black] bg-white z-[2] absolute top-[80px] w-[15%] ${
                isArabic ? "text-[15px]" : ""
              }`}
              onMouseEnter={handleSaleHover}
              onMouseLeave={handleSaleLeave}
            >
              {sales &&
                sales.map((sale, index) => (
                  <div
                    key={sale.id}
                    className="flex justify-center items-center flex-col  h-[40px] text-black "
                  >
                    {sale.products_count && sale.products_count > 0 ? (
                      <Link
                        to={`/sale/products/${sale.id}`}
                        className={`w-[70%] xl:w-[100%] h-[100%] flex justify-center items-center hover:font-[600] lg:text-[1.5vw] text-center p-[2%] font-[FahKwang] ${
                          index !== sales.length - 1
                            ? "border-b-[1px] border-b-[black]"
                            : ""
                        }`}
                      >
                        {sale.sale}
                      </Link>
                    ) : (
                      <p>{sale.sale}</p>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="w-[20%] text-center lg:text-[12px] flex   items-center h-[100%] border-[1px] border-b-[1px] bg-[#656e9a] xl:flex-col xl:justify-end xl:gap-[15%] xl:items-center ">
          <div className=" w-[50%] xl:w-[100%] flex justify-center items-center lg:justify-center xl:justify-start gap-[15%] xl:gap-[5%] px-[5%]  ">
            <div className="flex justify-center items-center ">
              {Logged ? (
                <Link
                  to="/account"
                  className={`text-black hover:text-[#f1b094]  ${
                    isArabic ? " flex flex-row-reverse gap-[5%]" : ""
                  }`}
                >
                  {t("navbar.hello")} <span>{Logged}</span>
                </Link>
              ) : (
                <Link to="/login" className="">
                  {" "}
                  <img
                    className="w-[25px] h-[25px]"
                    src={account}
                    alt="account"
                  ></img>{" "}
                </Link>
              )}
            </div>
            <div className="relative  ">
              <Link to="/cart" className="flex justify-end items-start ">
                {cartLength == 0 ? (
                  <p></p>
                ) : (
                  <p className=" w-[15px] text-[center] flex items-center absolute top-[-35%] left-[80%] justify-center h-[15px] rounded-[100px] text-[10px] bg-[#d98865]">
                    {cartLength}
                  </p>
                )}
                <img className="w-[25px]  h-[25px]" src={cart} alt="cart"></img>
              </Link>
            </div>
          </div>
          <div className=" text-black xl:justify-end w-[50%] xl:w-[100%] flex justify-center gap-[15%] xl:gap-[5%] px-[5%]">
            <Currency className="" />

            <div>
              {i18n.language === "en" && (
                <button onClick={() => changeLanguage("ar")}>العربية</button>
              )}
              {i18n.language === "ar" && (
                <button onClick={() => changeLanguage("en")}>English</button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive section */}

      <div className="h-[100px]  md:flex flex-wrap p-[2%] text-white justify-between items-center bg-[#082252] hidden">
        {/* <div className="w-[30%] h-[100%] flex justify-evenly items-center ">
          <Currency className="currencytext" />
          <div>
            {i18n.language === "en" && (
              <button onClick={() => changeLanguage("ar")}>العربية</button>
            )}
            {i18n.language === "ar" && (
              <button onClick={() => changeLanguage("en")}>English</button>
            )}
          </div>
        </div> */}
        <div className="w-[30%] ">
        <div className="  flex w-[100%] justify-evenly">
            <div className="flex justify-center items-center ">
              {Logged ? (
                <Link to="/account" className="text-white hover:text-[#f1b094]">
                  {t("navbar.hello")}, {Logged}
                </Link>
              ) : (
                <Link to="/login" className="">
                 
                  <VscAccount  className="w-[22px] h-[22px]" />
                </Link>
              )}
            </div>
            <div className=" flex justify-center items-center  ">
              <Link to="/cart" className=" w-[100%] relative  text-white  ">
                {cartLength == 0 ? (
                  <p></p>
                ) : (
                  <p className="  absolute top-[-40%] left-[90%] w-[15px] text-[center] flex items-center justify-center h-[15px] rounded-[100px] text-[10px] bg-[#d98865]">
                    {cartLength}
                  </p>
                )}
               
                <BsCart3  className="w-[22px]  h-[22px]"/>
              </Link>
            </div>
          </div>

       
        </div>
        

        <Link
          to="/"
          className="w-[30%]  h-[100%] flex justify-center items-center "
        >
          <img src={logo} alt="cosmo-logo" className="w-[200px] "></img>
        </Link>
<div className=" h-[100%] flex flex-col justify-end items-end gap-[15%] ">
<div className="w-[30%] flex justify-end items-center">
          {closeIcon ? (
            <AiOutlineClose
              className=" w-[25px] h-[25px]"
              onClick={handleCloseMenu}
            />
          ) : (
            <FaBarsStaggered
              onClick={handleOpenMenu}
              className=" w-[20px] h-[20px]"
            />
          )}
        </div>
       <div className=" w-[90px]  flex justify-between  ">
          <Currency className="currencytext" />
          <div>
            {i18n.language === "en" && (
              <button onClick={() => changeLanguage("ar")}>العربية</button>
            )}
            {i18n.language === "ar" && (
              <button onClick={() => changeLanguage("en")}>English</button>
            )}
          </div>
        </div>
</div>

     
           
      </div>
      {openMenu && (
        <div
          className={`absolute h-[auto] w-[100%]  z-[4]  bg-[#082252] mt-[-2px] text-[white] p-[5%] hidden md:block  ${
            isArabic ? "text-right" : ""
          }`}
        >
          {departments &&
            departments.map((department) => (
              <div
                key={department.id}
                onMouseEnter={() => handleDepartmentHover(department.id)}
                onMouseLeave={handleHoverLeave}
                className=" z-[4]  text-[15px] pt-[2%]"
              >
                <Link>{department.departmentName}</Link>
                <hr className="w-[100%] pb-[2%]"></hr>
                {(hoveredDepartment === department.id ||
                  hoveredDropdown === department.id) &&
                  department.categories && (
                    <div
                      onMouseEnter={() => handleDropdownHover(department.id)}
                      onMouseLeave={handleHoverLeave}
                    >
                      <div className=" flex justify-start items-start flex-col">
                        {department.categories.map((category, index) => (
                          <div
                            key={category.id}
                            className="flex justify-start items-start flex-col w-[100%] px-[2%]"
                            onClick={() =>
                              handleCategoryHover(category.id, department.id)
                            }
                          >
                            <Link
                              className={`h-[fit-content] text-[white] w-[100%] border-b-[1px] border-b-[white] font-[FahKwang] text-[12px]  py-2 ${
                                hoveredCategory === category.id
                                  ? "font-bold border-b-[#131e32]"
                                  : ""
                              } ${
                                index === department.categories.length - 1
                                  ? "border-b-[0px]"
                                  : ""
                              }`}
                            >
                              {category.categoryName}
                            </Link>
                            {hoveredCategory === category.id &&
                              category.subcategories && (
                                <div
                                  className={`flex  h-[fit-content] text-[12px] items-start flex-col border-b-[white] pb-[5%] border-b-[1px] ${
                                    isArabic
                                      ? "w-[100%] text-right"
                                      : "justify-start w-[70%]"
                                  }`}
                                >
                                  {category.subcategories.map((subcategory) =>
                                    subcategory.products_count &&
                                    subcategory.products_count > 0 ? (
                                      <Link
                                        to={`/subcategory/products/${subcategory.id}`}
                                        key={subcategory.id}
                                        className={`px-4 py-[0] text-[#cfcfcf] font-[100] hover:font-bold font-[FahKwang] ${
                                          isArabic ? " text-right w-[100%]" : ""
                                        }`}
                                      >
                                        {subcategory.subcategoryName}
                                      </Link>
                                    ) : (
                                      <div
                                        key={subcategory.id}
                                        className={`px-4 py-[0] text-[#a6a6a6] font-[100] font-[FahKwang] ${
                                          isArabic ? " text-right w-[100%]" : ""
                                        }`}
                                      >
                                        {subcategory.subcategoryName}
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            ))}

          <Link
            className={`w-[100%] text-[15px] pt-[2%] flex  z-[2] ${
              isArabic
                ? "text-right flex justify-end items-end"
                : "justify-start items-start text-start"
            }`}
            onMouseEnter={handleResCollectionClick}
          >
            {t("navbar.ourCollection")}
          </Link>
          <hr className="w-[100%]"></hr>
          {showResCollection && (
            <div className=" w-[100%]">
              {collection &&
                collection.map((collections, index) => (
                  <div
                    key={collections.id}
                    className="flex justify-start items-start flex-col"
                  >
                    {collections.products_count &&
                    collections.products_count > 0 ? (
                      <Link
                        onClick={handleCloseMenu}
                        to={`/collection/${collections.id}`}
                        className={` text-[12px] p-[2%] ${
                          isArabic ? "w-[100%] text-[10px] px-[3%]" : "w-[70%]"
                        } font-[FahKwang] ${
                          index !== collection.length - 1
                            ? "border-b-[1px] border-b-[white]"
                            : ""
                        }`}
                      >
                        {collections.collectionName}
                      </Link>
                    ) : (
                      <p> {collections.collectionName}</p>
                    )}
                  </div>
                ))}
            </div>
          )}
          <Link
            className={`w-[100%] text-[15px] pt-[4%] flex ${
              isArabic
                ? "text-right flex justify-end items-end "
                : " text-start  justify-start items-start"
            }`}
            onMouseEnter={handleResSaleClick}
          >
            {t("navbar.sales")}
          </Link>
          <hr className="w-[100%]"></hr>

          {showResSales && (
            <div className=" w-[100%]">
              {sales &&
                sales.map((sale, index) => (
                  <div
                    key={sale.id}
                    className="flex justify-start items-start flex-col"
                  >
                    {sale.products_count && sale.products_count > 0 ? (
                      <Link
                        className={` text-[12px] p-[2%] font-[FahKwang] ${
                          isArabic ? "w-[100%] px-[3%] text-[10px]" : "w-[70%]"
                        }`}
                      >
                        {sale.sale}
                      </Link>
                    ) : (
                      <p>{sale.sale}</p>
                    )}
                  </div>
                ))}
            </div>
          )}

        
        </div>
      )}
     
    </div>
    <AnnouncementBar />
    </>
  );
}

export default Navbar;
