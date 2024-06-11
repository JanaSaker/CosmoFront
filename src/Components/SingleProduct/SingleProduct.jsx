import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/swiper-bundle.css';
import {useParams } from 'react-router-dom';
import axios from 'axios';
import { useQuery } from 'react-query';
import { Mousewheel, Pagination, Navigation } from 'swiper/modules';
import Loader from "../../images/Loader/cosmo_website_loader_transparent_Fast.gif"
function SingleProduct() {
  const { productId } = useParams();
  const [imageUrl, setImageUrl] = useState('');
  const [sizes, setSizes] = useState([]);
  const [swiperDirection, setSwiperDirection] = useState('vertical');
  const [swiperModules, setSwiperModules] = useState([Mousewheel, Pagination]);
  const [selectedSize, setSelectedSize]= useState('')
  const [isMaxQuantityReached, setIsMaxQuantityReached] = useState(false);

const PREFIX_LENGTH = 250;
const SUFFIX_LENGTH = 8;

const extractUserId = (obfuscatedUserId) => {
  return obfuscatedUserId.slice(PREFIX_LENGTH, obfuscatedUserId.length - SUFFIX_LENGTH);
};

const obfuscatedUser = localStorage.getItem("clientInfo");
const user = obfuscatedUser ? extractUserId(obfuscatedUser) : null;


  const { data: productData, isLoading, isError } = useQuery(['product', productId], async () => {
    const res = await axios.get(`https://www.cosmo.global/laravel/api/getAllproductInfo/${productId}`);
    setSizes( res.data.product.sizes)
    return res.data.product;
  });

  const setImageChange = (imageUrl) => {
    setImageUrl(imageUrl);
  };


  const handleStoreInLS =async () => {
    const quantity = 1;
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const sizeInfo = sizes.find(size => size.id === parseInt(selectedSize, 10));
    const maxQuantity = sizeInfo ? parseInt(sizeInfo.quantity, 10) : 0;

    const existingItemIndex = existingCart.findIndex(item => item.productId === productId && item.selectedSize === selectedSize);

    if (existingItemIndex !== -1) {
      if (existingCart[existingItemIndex].quantity < maxQuantity) {
        existingCart[existingItemIndex].quantity += quantity;
        if (existingCart[existingItemIndex].quantity >= maxQuantity) {
          existingCart[existingItemIndex].quantity = maxQuantity;
          setIsMaxQuantityReached(true);
        } else {
          setIsMaxQuantityReached(false);
        }
      }
    } else {
      if (quantity <= maxQuantity) {
        const newCartItem = { productId, selectedSize, quantity };
        existingCart.push(newCartItem);
        setIsMaxQuantityReached(quantity === maxQuantity);
      }
    }

    if(user){
      const userId = {
        user_auth_id: user,
        status: "Added To Cart",
        products: [
          {
              product_id: productId,
              quantity: quantity,
              size_id: selectedSize,
              productPrice: 50
          }
      ],
      }
      const res = await axios.post("https://www.cosmo.global/laravel/api/add-user-cart", userId);
      localStorage.setItem("cartId", res.data.cart.id)
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    const totalQuantities = existingCart.reduce((total, item) => total + item.quantity, 0);
    localStorage.setItem("cartLength", totalQuantities);
    window.dispatchEvent(new Event('storage'));
  };




  

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 950) {
        setSwiperDirection('horizontal');
        setSwiperModules([Navigation, Pagination]);
      } else {
        setSwiperDirection('vertical');
        setSwiperModules([Mousewheel, Pagination, Navigation]);
      }
    };


    window.addEventListener('resize', handleResize);
    handleResize(); 
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const sizeInfo = sizes.find(size => size.id === parseInt(selectedSize, 10));
    const maxQuantity = sizeInfo ? parseInt(sizeInfo.quantity, 10) : 0;

    const existingItem = existingCart.find(item => item.productId === productId && item.selectedSize === selectedSize);
    if (existingItem && existingItem.quantity >= maxQuantity) {
      setIsMaxQuantityReached(true);
    } else {
      setIsMaxQuantityReached(false);
    }
  }, [selectedSize, sizes, productId]);

  if (isError) return <div>Error fetching data</div>;

 
  return (
   
   <div className=''>
      {isLoading ?
      <div className='flex justify-center items-center h-[100vh] w-[100%]'>
        <img className='w-[50px]' src={Loader} alt='parrot-loader'></img>
      </div> :
      <div className=' font-[FrutigerLTCom-Roman] '>

        <div className='flex p-[3%] xl:pl-[0] xl:gap-[2%] pl-[10%] lg:p-[0] gap-[4%] h-[110vh] justify-center items-start lg:items-center flex-row lg:flex-col lg:h-[auto] w-[100%]'>
      <div className={`flex gap-[0.2%] justify-center items-start flex-row lg:flex-col w-[60%] lg:w-[100%] lg:mb-4 h-[100%] ${swiperDirection === 'horizontal' ? 'w-full' : ''}`}>
      <Swiper
        direction={swiperDirection}
        spaceBetween={2}
        mousewheel={swiperModules.includes(Mousewheel)}
        navigation={swiperModules.includes(Navigation)}
        modules={swiperModules}
        className="h-[100%] w-full swiperTrial"
        breakpoints={{
        
          950: {
            slidesPerView: 3,
          },
        }}
      >
        {productData.images?.map((prodImages) => (
          <SwiperSlide key={prodImages.id} className='single-slide'>
            <div className='h-[100%] lg:w-[100%] lg:h-[100%]' onClick={() => setImageChange(prodImages.ImageURL)}>
              <img className='cursor-pointer'  src={`https://www.cosmo.global/laravel/api/storage/${prodImages.ImageURL}`} alt={`${prodImages.id}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {productData && (
        <div className='flex h-[100%] w-[88%] lg:hidden lg:w-[0]'>
          <img className='w-[100%] object-cover' src={`https://www.cosmo.global/laravel/api/storage/${imageUrl || productData.images[0].ImageURL}`} alt={`${productData.id}`} />
        </div>
      )}
     
    </div>
    <div className='h-[100%] w-[20%] xl:w-[30%] lg:w-[100%] lg:p-[5%] flex justify-between flex-col'>
      <div className='h-[100%] w-[100%] flex justify-between flex-col'>
        <div className='w-[100%]'>
          <h1 className='leading-[1] pb-[2%] sm:text-[19px]'>{productData.productName}</h1>
          <p className='text-[25px] leading-[1] w-[100%] sm:text-[19px]'>{productData.productTitle}</p>
          <p className='py-[2%] pb-[8%] xl:pb-[0%] xl:pt-[5%] lg:py-[1%] text-[18px] sm:text-[17px]'>{productData.productPrice} USD</p>
        </div>
        <div className='dropdown-container '>
  <select className='custom-select cursor-pointer w-[100%] text-[0.8vw] xl:text-[15px] h-[40px] md:h-[35px] bg-[#EEEEEE] border-[0.5px] px-[5%] border-black'
    value={selectedSize}
    onChange={(e) => setSelectedSize(e.target.value)}>
    <option value="">SELECT SIZE</option>
    {productData.sizes?.map((prodSize) => (
      <option  key={prodSize.id} value={prodSize.id}>
        
        {prodSize.size}
      </option>
    ))}
  </select>
</div>
        <div className='flex flex-col items-start h-[65%] mt-[2%] bg-[#e6e5e5]'>
          <div className=' h-[12%]  px-[3%] lg:pl-[0%]  w-[100%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] md:py-[5%] border-white h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>DESIGN</h2>
            <p className='text-[0.8vw] xl:text-[13px] text-[#7d7d7d]'>{productData.productDesign}</p>
          </div>
          </div>
          <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>COUNTRY</h2>
            <p className='text-[0.8vw] xl:text-[12px] text-[#7d7d7d]'>{productData.productCountry}</p>
          </div>
          </div>
          <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>COLOR</h2>
            <p className='text-[0.8vw] xl:text-[12px] text-[#7d7d7d]'>{productData.productColor ?? '---'}</p>
          </div>
          </div>
          <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>FABRIC</h2>
            <p className='text-[0.8vw] xl:text-[12px] text-[#7d7d7d]'>{productData.productFabric}</p>
          </div>
          </div>

            <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>WASHING INSTRUCTIONS</h2>
            <p className='text-[0.8vw] xl:text-[12px] text-[#7d7d7d]'>{productData.productWashing}</p>
          </div>
          </div>
          <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <h2 className='text-[0.9vw] xl:text-[15px] text-[#1e335a]'>WEARING</h2>
            <p className='text-[0.8vw] xl:text-[12px] text-[#7d7d7d]'>{productData.productWearing}</p>
          </div>
          </div>
          <div className=' h-[12%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className='border-b-[0.5px] border-white md:py-[5%] h-[100%] w-[100%] p-[2%] flex items-start flex-col justify-center' >
            <p className='text-[0.8vw] xl:text-[12px] xl:w-[100%] w-[12vw] text-[#7d7d7d]'>To fit you well, kindly refer to our <strong className='text-[#1e335a]'>SIZE CHART</strong></p>
          </div>
          </div>
          <div className=' h-[15%]  px-[3%]  w-[100%]  lg:pl-[0%] leading-[1.2] flex justify-center items-start flex-col'>
          <div className=' h-[100%] w-[100%] p-[2%] md:py-[5%] flex items-start flex-col justify-center' >
            <p className='text-[0.8vw] xl:text-[12px] xl:w-[100%] w-[12vw] text-[#7d7d7d]'>For more info about the shipping process, kindly refer to the <strong className='text-[#1e335a]'>SHIPPING POLICY.</strong></p>
          </div>
          </div>
        </div>
        {isMaxQuantityReached && 
        <div className=' w-[100%] flex items-center justify-center'>
        <p className='text-center text-[12px] w-[80%] text-[#ea9e7e]'>You have reached the maximum quantities available of this size</p>

        </div>
        }
        
        <div className='md:mt-[2%] h-[50px] leading-[1.2] flex justify-center items-center flex-col'>
  {selectedSize === "" ? (
    <button className='w-[100%] h-[50px] bg-[#676f98] text-white text-[1vw] xl:text-[15px] cursor-not-allowed'>ADD TO CART</button>
  ) : (
    <button 
      onClick={handleStoreInLS}  
      disabled={isMaxQuantityReached}  // Adding disabled attribute
      className={`w-[100%] h-[50px] text-white text-[1vw] xl:text-[15px] ${isMaxQuantityReached ? 'bg-[#475164] cursor-not-allowed hover:bg-[#475164] text-[#c1c1c1] hover:text-[#c1c1c1]' : 'bg-[#676f98]'} hover:text-[#ea9e7e] hover:bg-[#2f4672]`}
    >
      ADD TO CART
    </button>
  )}
</div>


        
       
      </div>
    </div>
  </div>
  </div>
}
  </div>
     
     
   
  );
}

export default SingleProduct;
