import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";
import { useQuery } from "react-query";
import saleFlag from "../../images/Products/sales-flag.png";
import { useTranslation } from "react-i18next";
function ProductsPerCategory() {
  const { categoryId } = useParams();
  const [page, setPage] = useState(1);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setIsLoading] = useState(false);
  const [moreItems, setMoreItems] = useState(false);
  const [noMoreItems, setNoMoreItems] = useState(false);
  const [initialLoadingComplete, setInitialLoadingComplete] = useState(false);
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

  const getCategoryName = async () => {
    const res = await axios.get(
      `http://localhost:8000/api/CategoryCorrespondingDepand/${categoryId}`, {
        params: { locale: selectedLang},
    }
    );

    const categoryData = res.data;

    return categoryData;
  };

  const { data: categoryData } = useQuery(
    ["products", categoryId],
    getCategoryName
  );

  const getProductsPerCategory = async () => {
    let response;
    try {
      response = await axios.get(
        `http://localhost:8000/api/categories/${categoryId}/products/${page}?productVisible=1`, {
          params: { locale: selectedLang},
      }
      );
      if (page === 1) {
        setCategoryProducts(response.data.data);
      } else {
        setCategoryProducts((prevProducts) => [
          ...prevProducts,
          ...response.data.data,
        ]);
      }
    } catch (error) {
      throw new Error(error.response.data.message);
    } finally {
      if (page > 1 && response.data.data.length === 0) {
        setMoreItems(false);
        setNoMoreItems(true);
      }
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true);
      setInitialLoadingComplete(true);
    }, 3000);
  }, []);

  useEffect(() => {
    getProductsPerCategory();
  }, [categoryId, page]);

  useEffect(() => {
    setCategoryProducts([]);
    setPage(1);
  }, [categoryId]);

  const handleScroll = () => {
    if (!initialLoadingComplete) {
      return;
    }
    if (
      window.innerHeight + document.documentElement.scrollTop + 1 >=
      document.documentElement.scrollHeight
    ) {
      setMoreItems(true);
      setPage((prevPage) => prevPage + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [initialLoadingComplete]);

  return (
    <div>
      <div className=" w-[100%] uppercase flex items-center">
        {categoryData?.departments?.map((department) => (
          <div
          className={`flex h-[50px] justify-end items-center  md:w-[100%] ${isArabic?" w-[100%] text-[15px] ":"w-[600px] flex-row-reverse"}`}
            key={department.id}
          >
            {categoryData && (
              <p className="px-[2%] py-[0.5%] sm:text-[12px] hover:cursor-pointer">
                {categoryData.categoryName}{" "}
              </p>
            )}
             <p className={`border-x-[1.5px] sm:text-[12px]  px-[2%] py-[0.5%] hover:cursor-pointer ${isArabic?"border-l-[black]":"border-r-[black]"}`}>
             
              <strong>{department.departmentName}</strong>{" "}
            </p>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="w-[100%] h-[auto]  flex-wrap flex justify-start items-start pl-[0.2%] gap-[0.1%] flex-row  font-[100] text-white font-[FahKwang]">
          {categoryProducts?.map((singleColl, index) => (
            <div
              key={index}
              className="relative w-[33%] mt-[0.1%] h-[900px] xl:h-[600px] lg:h-[500px] md:h-[300px] sm:h-[200px]"
            >
              {singleColl.totalQuantity && singleColl.totalQuantity > 0 ? (
                <Link to={`/single/product/${singleColl.id}`}>
                  <div className="cursor-pointer flex justify-between h-[100%] p-[5%] items-end top-0 left-0 w-[100%] text-left overlay bg-opacity-50 bg-[#292e3c3b] absolute inset-0 z-[1] transition-opacity duration-300 opacity-0 hover:opacity-[700]">
                  <div className={`cursor-pointer flex justify-between h-[100%] p-[5%] items-end top-0 left-0 w-[100%] text-left overlay bg-opacity-50 bg-[#0f1a3a] absolute inset-0 z-[1] transition-opacity duration-300 opacity-0 hover:opacity-[700] ${isArabic?"flex-row-reverse text-right":""}`}>
                      <p className="leading-[1] font-[100] w-[60%] text-[1.2vw] uppercase">
                        {singleColl.productName}
                      </p>
                      {singleColl.productSale ? (
                        <div className="flex justify-center items-center gap-[2%] w-[12vw]">
                          <p className=" text-[0.9vw]  font-[FrutigerLTCom-Roman] line-through text-[#cccccc]">
                            {(singleColl.productPrice * currencyValue).toFixed(
                              2
                            )}{" "}
                            {selectedCurrency}
                          </p>

                          <p className={`w-[50%] font-[FrutigerLTCom-Roman] ${isArabic?"text-left text-[0.9vw]":"text-right text-[1vw]"}`}>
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
                        <p className={`w-[50%] font-[FrutigerLTCom-Roman] ${isArabic?"text-left text-[0.9vw]":"text-right text-[1vw]"}`}>
                          {(singleColl.productPrice * currencyValue).toFixed(2)}{" "}
                          {selectedCurrency}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="flex justify-center items-center w-full h-full absolute top-0 left-0 z-[1]">
                  <div className="flex justify-center items-center h-[100%] p-[5%] w-[100%] text-center overlay bg-opacity-50 bg-[#131e43b8] transition-opacity duration-300 opacity-0 hover:opacity-[700]">
                    <p className="leading-[1] font-[100] font-[FahKwang] text-[2.5vw] uppercase">
                      SOLD OUT
                    </p>
                  </div>
                </div>
              )}

              {singleColl.productSale && (
                <div className="flex justify-center items-start absolute top-0 right-0 z-[1]">
                  <div className="flex justify-center items-center py-[20%] w-[100%] text-center">
                    <img className=" w-[11vw]" src={saleFlag}></img>
                    <p className="leading-[1] font-[100] font-[FahKwang] text-[1vw] uppercase absolute  top-[42%] right-[25%]">
                      {singleColl.productSale}% off
                    </p>
                  </div>
                </div>
              )}

              <img
                className="w-full h-[100%] object-cover relative z-0"
                src={`http://localhost:8000/api/storage/${singleColl.media1}`}
                alt={`${singleColl.id}`}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[80vh] flex justify-center items-center text-[black]">
          <img
            className="w-[50px] md:w-[30px] sm:w-[20px]"
            src={loader}
            alt="parrot-loader"
          />
        </div>
      )}
    </div>
  );
}

export default ProductsPerCategory;
