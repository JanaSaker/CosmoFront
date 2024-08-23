import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif";
import saleFlag from "../../images/Products/sales-flag.png";
import { useQuery } from "react-query";
import { useTranslation } from "react-i18next";
import fallout from "../../images/Products/C-image-missing.png"

function ProductsPerSubcategory() {
  const { subcategoryId } = useParams();
  const [page, setPage] = useState(1);
  const [subcategoryProducts, setSubcategoryProducts] = useState([]);
  const [loading, setIsLoading] = useState(false);
  // const [moreItems, setMoreItems] = useState(false);
  const [moreItems, setMoreItems] = useState(true); 
  // const [noMoreItems, setNoMoreItems] = useState(false);
  // const [initialLoadingComplete, setInitialLoadingComplete] = useState(false);
  const [showMoreLoading, setShowMoreLoading]= useState(false)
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
  const getProductBySubcategory = async () => {
    const subcategoryRes = await axios.get(
      `http://localhost:8000/api/SubcategoryCorrespondingDepandCat/${subcategoryId}`, {
        params: { locale: selectedLang},
    }
    );
    const subcategoryData = subcategoryRes.data.subcategory;

    return subcategoryData;
  };

  const { data: subcategoryData } = useQuery(
    ["products", subcategoryId],
    getProductBySubcategory
  );

  const getProductsPerSubcategory = async () => {
    let response;
    try {
      response = await axios.get(
        `http://localhost:8000/api/product/${subcategoryId}/${page}?productVisible=1`, {
          params: { locale: selectedLang},
      }
      );

      if (page === 1) {
        setSubcategoryProducts(response.data.data);
      } else {
        setSubcategoryProducts((prevProducts) => [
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

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true);
      // setInitialLoadingComplete(true);
    }, 3000);
  }, [subcategoryId]);

  useEffect(() => {
    getProductsPerSubcategory();
  }, [subcategoryId, page]);

  useEffect(() => {
    setSubcategoryProducts([]);
    setPage(1);
    setMoreItems(true);
  
    // setNoMoreItems(false);
  }, [subcategoryId]);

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

  const handleLoadMore = () => {
    setShowMoreLoading(true)
    if (moreItems) {
      setPage((prevPage) => prevPage + 1);
    }

  };

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [initialLoadingComplete]);

  return (
    <div>
      <div className="   w-[100%] uppercase flex items-center">
        {subcategoryData?.category?.map((cat) => (
          <div
          className={`flex h-[50px] justify-end items-center  md:w-[100%] ${isArabic?" w-[100%] text-[15px] ":"w-[600px] flex-row-reverse"}`}
            key={cat.id}
          >
            {subcategoryData && (
              <p className="px-[2%] py-[0.5%] sm:text-[12px] hover:cursor-pointer">
                {subcategoryData.subcategoryName}
              </p>
            )}
            <Link
              to={`/category/products/${cat.id}`}
              className="border-x-[1.5px] sm:text-[12px] border-x-[black] px-[2%] py-[0.5%] hover:cursor-pointer"
            >
              
              {cat.categoryName}
            </Link>
            {cat?.departments.map((dep) => (
              <p key={dep.id} className="sm:text-[12px] px-[2%] py-[0.5%]">
                <strong>{dep.departmentName}</strong>
              </p>
            ))}
          </div>
        ))}
      </div>

      {loading ? (
        <div className="">
        <div className="min-h-[100vh] xl:min-h-[80vh]  h-[auto] flex-wrap flex justify-start md:justify-evenly pl-[0.2%] items-start gap-[0.1%] flex-row font-[100] text-white font-[FahKwang]">
          {subcategoryProducts?.map((singleProdSub, index) => (
            <div
              key={index}
              className="relative bg-[#eeeeee] w-[19.8%] lg:w-[24.7%] md:w-[49.2%] mt-[0.1%] md:mt-[0.5%] "
            >
            
               {singleProdSub.productSale && (
                 <div className="flex justify-center items-start absolute top-0 right-0 z-[1]">
                 <div className="flex  justify-center items-center py-[20%] w-[100%] text-center">
                   <img className=" w-[7vw]  md:w-[15vw]" src={saleFlag}></img>
                   <p className="leading-[1] font-[100] font-[FahKwang] text-[0.8vw] xl:text-[1vw]  md:text-[2vw] uppercase absolute  top-[42%] right-[30%]">
                     {singleProdSub.productSale}%
                   </p>
                 </div>
                </div>
              )}
              <>
             
                
              <div className=" flex flex-col justify-between min-h-[20rem] xl:min-h-[5rem] lg:min-h-[10rem] sm:min-h-[16rem] my-[1%]">
              <Link to={`/single/product/${singleProdSub.id}`}>
                <div className="min-h-[20rem] xl:min-h-[5rem] lg:min-h-[10rem] sm:min-h-[15rem] mt-[0.1%] md:mt-[0.5%] ">
                <img
                className=" w-[100%] h-[100%] object-cover "
                src={`http://localhost:8000/api/storage/${singleProdSub.media1}`}
                alt={`${singleProdSub.id}`}
                onError={(e) => { e.target.src = fallout; }}
               />

                </div>
              {console.log("singleProdSub", singleProdSub.productQuantity)}
              {console.log("singleProdSubTotal quantity", singleProdSub.totalQuantity)}
              </Link>
              {(!singleProdSub.totalQuantity && singleProdSub.totalQuantity <= 0 && 
  (singleProdSub.productQuantity === null || singleProdSub.productQuantity === 0)) && (
  <>
              <div className="flex justify-center items-center w-full h-[90%] xl:h-[80%] absolute top-0 left-0 z-[1]">
                   <div className="flex justify-center items-center p-[5%] w-[100%] text-center overlay bg-opacity-50 bg-[#223574bd] opacity-[700]">
                     <p className="leading-[1] font-[100] font-[FahKwang] text-[1.5vw] md:text-[4vw] uppercase">
                     {t("soldOut")}
                     </p>
                   </div>
                 </div>
                 </>
)}
             <div className=" h-[75px] xl:h-[70px] md:h-[60px] py-[3%] text-black ">
             <p className={`leading-[1] font-[100]  uppercase ${isArabic?"text-[18px] md:text-[15px] text-right":"xl:text-[12px] sm:text-[10px]"}`}>
                       {singleProdSub.productName}
                     </p>
                     {singleProdSub.productSale ? (
                      <div className={`flex gap-[2%] flex-col w-[100%]   ${isArabic?"text-right":""}`}>
                         <p className=" font-[FrutigerLTCom-Roman] xl:text-[10px]">
                           {(
                             (singleProdSub.productPrice -
                               singleProdSub.productPrice *
                                 (singleProdSub.productSale / 100)) *
                             currencyValue
                           ).toFixed(2)}
                           {selectedCurrency}
                         </p>
                          <p className=" text-[12px] xl:text-[10px]  font-[FrutigerLTCom-Roman] line-through text-[#a9a9a9]">
                           {(
                             singleProdSub.productPrice * currencyValue
                           ).toFixed(2)}
                           {selectedCurrency}
                         </p>

                        
                       </div>
                     ) : (
                       <p className={` w-[100%] xl:text-[10px] font-[FrutigerLTCom-Roman] ${isArabic?"text-right":""}`}>
                         {(singleProdSub.productPrice * currencyValue).toFixed(
                           2
                         )}
                         {selectedCurrency}
                       </p>
                     )}

             </div>
                    </div>
             
              </>
           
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
        </div>
        
      ) : (
        <div className="h-[80vh]  flex justify-center items-center text-[black]">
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

export default ProductsPerSubcategory;
