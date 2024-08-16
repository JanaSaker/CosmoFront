import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";
import Clogo from "../../images/Collection/C-peach.png";
import saleFlag from "../../images/Products/sales-flag.png";
import { useQuery } from "react-query";
import { useTranslation } from "react-i18next";

function ProductsPerCollection() {
  const { collectionId } = useParams();
  const [page, setPage] = useState(1);
  const [collectionProducts, setCollectionProducts] = useState([]);
  const [loading, setIsLoading] = useState(false);
  const [moreItems, setMoreItems] = useState(true);
   const [showMoreLoading, setShowMoreLoading]= useState(false)
  // const [moreItems, setMoreItems] = useState(false);
  // const [noMoreItems, setNoMoreItems] = useState(false);
  // const [initialLoadingComplete, setInitialLoadingComplete] = useState(false);
  const [currencyValue, setCurrencyValue] = useState(1);
  const selectedCurrency = localStorage.getItem("selectedCurrency");
  const [t, i18n] = useTranslation("global");
  const selectedLang = localStorage.getItem("lang");
  const isArabic = localStorage.getItem("lang") === "ar";


  useEffect(() => {
    const selectedCurrency = localStorage.getItem("selectedCurrency");
    if (selectedCurrency) {
      axios
        .post("http://localhost:8000/api/currency-name", {
          currency_name: selectedCurrency,
        })
        .then((response) => {
          setCurrencyValue(response.data.currency_value);
        })

        .catch((error) => {
          console.error("Error fetching currency value:", error);
        });
    }
  }, []);

  const getProductsPerCollection = async () => {
    let response;
    try {
      response = await axios.get(
        `http://localhost:8000/api/collection/${collectionId}/products/${page}?productVisible=1`, {
          params: { locale: selectedLang},
      }
      );

      if (page === 1) {
        setCollectionProducts(response.data.data);
      } else {
        setCollectionProducts((prevProducts) => [
          ...prevProducts,
          ...response.data.data,
        ]);
      }
    } catch (error) {
      throw new Error(error.response.data.message);
    } finally {
       setShowMoreLoading(false)
      if (page > 1 && response.data.data.length === 0) {
        setMoreItems(false);
        // setNoMoreItems(true);
      }
    }
  };

  const getCollectionName = async () => {
    const subcategoryRes = await axios.get(
      `http://localhost:8000/api/collection/name/${collectionId}`, {
        params: { locale: selectedLang},
    }
    );

    return subcategoryRes.data;
  };

  const { data: collectionTitle } = useQuery(
    ["products", collectionId],
    getCollectionName
  );

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true);
      // setInitialLoadingComplete(true);
    }, 3000);
  }, [collectionId]);

  useEffect(() => {
    getProductsPerCollection();
  }, [collectionId, page]);

  useEffect(() => {
    setCollectionProducts([]);
    setPage(1);
     setMoreItems(true);
  }, [collectionId]);

  // const handleScroll = () => {
  //   if (!initialLoadingComplete) {
  //     return;
  //   }
  //   if (
  //     window.innerHeight + document.documentElement.scrollTop + 1 >=
  //     document.documentElement.scrollHeight
  //   ) {
  //     setMoreItems(true);
  //     setPage((prevPage) => prevPage + 1);
  //   }
  // };

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [initialLoadingComplete]);

    const handleLoadMore = () => {
    setShowMoreLoading(true)
    if (moreItems) {
      setPage((prevPage) => prevPage + 1);
    }

  };

  return (
    <div className="">
      <div className=" w-[100%] uppercase flex items-center">
        <div className={`flex h-[50px] justify-end items-center  md:w-[100%] ${isArabic?" w-[100%] text-[15px] ":"w-[600px] flex-row-reverse"}`}>
          {collectionTitle && (
            <p className="px-[2%] py-[0.5%] sm:text-[12px] hover:cursor-pointer">
              {collectionTitle.collectionName}{" "}
            </p>
          )}
          <p className={`border-x-[1.5px] sm:text-[12px]  px-[2%] py-[0.5%] hover:cursor-pointer ${isArabic?"border-l-[black]":"border-r-[black]"}`}>
           
            <strong>{t("collectionPage.title")}</strong>{" "}
          </p>
        </div>
      </div>
      {loading ? (
        <>
          <div className="w-[100%] min-h-[100vh]   h-[auto]  flex-wrap flex items-center md:justify-evenly pl-[0.2%] gap-[0.15%] flex-row  font-[100] text-white font-[FrutigerLTCom-Roman]">
            <div className={` relative w-[19.8%] 2xl:hidden py-[3%] pr-[2%]  mt-[0.4%] text-black flex justify-center flex-col ${isArabic?"text-right":"items-start "}`}>
              <h1 className={`text-[1.8vw] font-[FahKwang] leading-[1]  ${isArabic?"text-[2vw]":" w-[70%]"}`}>
              {t("collectionPage.p1")}
              </h1>
              <h2 className=" text-[1vw]  w-[100%]">{t("collectionPage.p2")}</h2>
              <p className={` pt-[5%]  leading-[1] ${isArabic?"text-[0.8vw]":"text-[0.7vw]"}`}>
              {t("collectionPage.p3")}
              </p>
              <div className={`flex justify-center items-center  ${isArabic?" w-[100%]":"w-[70%]"}`}>
                <img src={Clogo} className={` ${isArabic?"w-[50%]":"w-[70%]"}`} alt="cosmo-C-Logo"></img>
              </div>
            </div>

            {collectionProducts &&
              collectionProducts?.map((singleColl) => (
                <div
                  key={singleColl.id}
                    className="relative bg-[#c1c1c1] h-[600px] xl:h-[600px] xl:min-h-[600px] min-h-[500px] 2xl:min-h-[400px] lg:h-[450px] lg:min-h-[450px] md:h-[50%] md:min-h-[50%]  w-[19.8%] xl:w-[33%] md:w-[49.2%]  mt-[0.1%] md:mt-[0.5%] "
                >
                  {singleColl.totalQuantity && singleColl.totalQuantity > 0 ? (
                    <Link to={`/single/product/${singleColl.id}`}>
                      <div className="cursor-pointer flex justify-between h-[100%] p-[5%] items-end top-0 left-0 w-[100%] text-left overlay bg-opacity-50 bg-[#292e3c3b] absolute inset-0 z-[1] transition-opacity duration-300 opacity-0 hover:opacity-[700]">
                        <div className={`cursor-pointer flex justify-between h-[100%] p-[5%] items-end top-0 left-0 w-[100%] text-left overlay bg-opacity-50 bg-[#0f1a3a] absolute inset-0 z-[1] transition-opacity duration-300 opacity-0 hover:opacity-[700] ${isArabic?"flex-row-reverse text-right":""}`}>
                          <p className={`leading-[1] font-[100]   uppercase  ${isArabic?"text-[1vw] xl:text-[1.5vw] md:text-[2vw]":"text-[0.8vw] xl:text-[1.3vw] md:text-[1.9vw]"}`}>
                            {singleColl.productName}
                          </p>
                          {singleColl.productSale ? (
 <div className={`flex gap-[2%]  items-center w-[8vw]  ${isArabic?"justify-start":"justify-end"}`}>
                              <p className="  text-[0.5vw] xl:text-[0.9vw] md:text-[1.3vw]  font-[FrutigerLTCom-Roman] line-through text-[#cccccc]">
                                {(
                                  singleColl.productPrice * currencyValue
                                ).toFixed(2)}{" "}
                                {selectedCurrency}
                              </p>

                              <p className=" text-[0.6vw]  xl:text-[1vw] md:text-[1.5vw]  font-[FrutigerLTCom-Roman]">
                                {(
                                  (singleColl.productPrice -
                                    singleColl.productPrice *
                                      (singleColl.productSale / 100)) *
                                  currencyValue
                                ).toFixed(2)}{" "}
                                {selectedCurrency}
                              </p>
                            </div>
                          ) : (
                             <p className={` w-[50%] font-[FrutigerLTCom-Roman] ${isArabic?"text-left text-[0.6vw] xl:text-[1vw] md:text-[1.5vw]":"text-right text-[0.6vw] xl:text-[1vw] md:text-[1.5vw]"}`}>
                              {(
                                singleColl.productPrice * currencyValue
                              ).toFixed(2)}{" "}
                              {selectedCurrency}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div className="flex justify-center items-center w-full h-full absolute top-0 left-0 z-[1]">
                      <div className="flex justify-center items-center h-[100%] p-[5%] w-[100%] text-center overlay bg-opacity-50 bg-[#131e43b8] transition-opacity duration-300 opacity-0 hover:opacity-[700]">
                        <p className="leading-[1] font-[100] font-[FahKwang] text-[1.5vw] uppercase">
                        {t("soldOut")}
                        </p>
                      </div>
                    </div>
                  )}
                  {singleColl.productSale && (
                    <div className="flex justify-center items-start absolute top-0 right-0 z-[1]">
                      <div className="flex justify-center items-center py-[20%] w-[100%] text-center">
                        <img className="w-[7vw] xl:w-[10vw] md:w-[15vw]" src={saleFlag}></img>
                        <p className="leading-[1] font-[100] xl:text-[1vw] md:text-[2vw] font-[FahKwang] text-[0.8vw] uppercase absolute  top-[42%] right-[30%]">
                          {singleColl.productSale}%
                        </p>
                      </div>
                    </div>
                  )}

                  <img
                    className="w-[100%] h-[100%] object-cover relative z-0"
                    src={`http://localhost:8000/api/storage/${singleColl.media1}`}
                    alt={`${singleColl.id}`}
                  ></img>
                </div>
              ))}
          </div>
            <div className="p-[2%] flex justify-center items-center">
      {moreItems && (
        <button
          onClick={handleLoadMore}
          className="w-[200px] py-[1%] text-center bg-[#676f98] text-white font-bold uppercase hover:text-[#ea9e7e] hover:bg-[#2f4672]"
          disabled={showMoreLoading}
       >
        {showMoreLoading?"Loading...":"Show More"}
          
        </button>
      )}

      </div>
        </>
      ) : (
        <>
          <div className="h-[80vh] flex justify-center items-center text-[black]">
            <img
              className="w-[50px] md:w-[30px] sm:w-[20px]"
              src={loader}
              alt="parrot-loader"
            />
          </div>
        </>
      )}
    </div>
  );
}

export default ProductsPerCollection;
