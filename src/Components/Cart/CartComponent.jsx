import React, { useEffect, useState } from 'react';
import { BsTrash3Fill } from "react-icons/bs";
import parrotCart from "../../images/Home/parrot.png";
import axios from 'axios';
import { Link } from 'react-router-dom';

function CartComponent() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [maxQuantity, setMaxQuantity] = useState([]);
  const [cartLength, setCartLength] = useState("");
  const [subtotal, setSubtotal] = useState(0);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('109'); 
  const [prodWeight,setProdWeight] = useState([])
  const [countryPrice,setCountryPrice]= useState('4')
  

  const cartItems = localStorage.getItem("cartLength")


  const getProductsInCart = async () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length > 0) {
      const sizeIds = cart.map((item) => item.selectedSize);
      const res = await axios.get("http://127.0.0.1:8000/api/product-size-cart", {
        params: {
          sizeIds: sizeIds
        }
      });
      const getQuantityMax = res.data;
      const maxQuan = getQuantityMax.map((item) => item.size);
      
      setProducts(getQuantityMax);
      setCart(cart);
      setMaxQuantity(maxQuan);
      
      const totalWeight = cart.reduce((total, item) => {
        const product = getQuantityMax.find(p => String(p.size.id) === String(item.selectedSize));
        return total + (product ? product.productWeight * item.quantity : 0);
      }, 0);
      setProdWeight(totalWeight)
      console.log("totalWeight", totalWeight)
      
    } else {
      setProducts([]);
      setCart([]);
    }
  };
  

  useEffect(() => {
    getProductsInCart();
  }, []);

  const findQuantity = (productId, selectedSize) => {
    const item = cart.find(
      (item) => String(item.productId) === String(productId) && String(item.selectedSize) === String(selectedSize)
    );
    return item ? item.quantity : 0;
  };

  const updateProdWeight = async (updatedCart) => {
    if (updatedCart.length > 0 && selectedCountry!==109) {
      const totalWeight = updatedCart.reduce((total, item) => {
        const product = products.find(p => String(p.size.id) === String(item.selectedSize));
        return total + (product ? product.productWeight * item.quantity : 0);
      }, 0);
      setProdWeight(totalWeight);
      
      const selectedCountryObj = countries.find(country => String(country.id) === String(selectedCountry));
      if (selectedCountryObj) {
        const response = await axios.get(`http://127.0.0.1:8000/api/shipping-details/${selectedCountryObj.id}?totalWeight=${totalWeight}`);
        const price = response.data.shippingFee;
        setCountryPrice(price);
      }
    } else if (selectedCountry === '109') {
      setProdWeight(0); 
      setCountryPrice(4);

    } else {
    
      setProdWeight(0); 
      setCountryPrice(0);
    }
  };
  
  useEffect(() => {
    updateProdWeight(cart, products);
  }, [cart, products, selectedCountry, countries]);
  

  const handleIncrease = (productId, selectedSize) => {
    const updatedCart = cart.map(item => {
      if (String(item.productId) === String(productId) && String(item.selectedSize) === String(selectedSize)) {
        const maxQuantityForSize = maxQuantity.find(q => q.id === selectedSize);
  
        if (maxQuantityForSize) {
          const newQuantity = Math.min(maxQuantityForSize.quantity, item.quantity + 1);
          return {
            ...item,
            quantity: newQuantity
          };
        }
      }
      return item;
    });
    updateCartState(updatedCart);
    updateProdWeight(updatedCart);
  };
  
  const handleDecrease = (productId, selectedSize) => {
    const updatedCart = cart.map(item => {
      if (String(item.productId) === String(productId) && String(item.selectedSize) === String(selectedSize)) {
  
        const newQuantity = Math.max(1, item.quantity - 1);
        return {
          ...item,
          quantity: newQuantity
        };
      }
      return item;
    });
    updateCartState(updatedCart);
    updateProdWeight(updatedCart);
  };
  
  const handleRemove = (productId, selectedSize) => {
    const updatedCart = cart.filter(item => {
      return !(String(item.productId) === String(productId) && String(item.selectedSize) === String(selectedSize));
    });
    updateCartState(updatedCart);
    updateProdWeight(updatedCart);
    getProductsInCart();
  };
  

  useEffect(() => {
    let total = 0;
    products.forEach(prod => {
      const item = cart.find(
        (item) => String(item.productId) === String(prod.product.id) && String(item.selectedSize) === String(prod.size.id)
      );
      if (item) {
        total += prod.product.productPrice * item.quantity;
      }
    });
    setSubtotal(total);
  }, [cart, products]);


  const updateCartState = (updatedCart) => {
    const newCartLength = updatedCart.reduce((total, item) => total + item.quantity, 0);
  
    setCartLength(newCartLength);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    localStorage.setItem("cartLength", JSON.stringify(newCartLength));
    window.dispatchEvent(new Event('storage'));
  };


  const getCountries = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/shipping-countries");
    setCountries(res.data.message);
  };

  useEffect(() => {
    getCountries();
  }, []);

const getUpdatedShippingPrice=async()=>{
  const selectedCountryObj = countries.find(country => String(country.id) === String(selectedCountry));
  if (selectedCountryObj && cart.length > 0 ) {
    const response = await axios.get(`http://127.0.0.1:8000/api/shipping-details/${selectedCountryObj.id}?totalWeight=${prodWeight}`);
    const price = response.data.shippingFee;
    setCountryPrice(price);
  }
}


useEffect(() => {
  const storedCountry = JSON.parse(localStorage.getItem("country"));
  if (storedCountry) {
    setSelectedCountry(storedCountry.id);
  } else {
    const defaultCountry = {
      id: '109',
      name: 'Lebanon'
    };
    localStorage.setItem("country", JSON.stringify(defaultCountry));
    setSelectedCountry(defaultCountry.id);
  }
}, []);


  const handleCountryChange = async (e) => {
    const selectedValue = e.target.value;
    setSelectedCountry(selectedValue);
    const selectedCountryObj = countries.find(country => String(country.id) === String(selectedValue));
   await getUpdatedShippingPrice()
    if (selectedCountryObj) {
      const countryData = {
        id: selectedCountryObj.id,
        name: selectedCountryObj.country_name
      };
      localStorage.setItem("country", JSON.stringify(countryData));
    }
  };

  return (
    <div className='h-[100vh] text-[#1e335a] pt-[8%] w-[100%] flex justify-evenly font-[FrutigerLTCom-Roman]'>
      <div className='w-[50%] h-[80vh] border-[1px] border-[#131e32] overflow-auto scrollbar-hidden'>
        <div className='w-[100%] flex items-center justify-center bg-[#131e32] h-[40px]'>
          <p className='text-[20px] text-white font-[FahKwang]'>SHOPPING CART</p>
        </div>
        {cartItems == 0 || !cartItems ? (
          <div className='gap-[5%] flex flex-col items-center p-[10%] h-[100%]'>
            <div className='h-[25%] w-[20%]'>
              <img className='h-[100%] w-[100%]' src={parrotCart} alt='parrotCart'></img>
            </div>
            <p className='text-[20px] font-[FrutigerLTCom-Roman] w-[40%] text-center'>You have no items in your Shopping Cart</p>
            <Link to="/" className='bg-[#676f98] font-[FahKwang] flex items-center justify-center hover:text-[#E79E7F] hover:bg-[#2f4672] h-[40px] text-white w-[120px]'>SHOP NOW</Link>
          </div>
        ) : (
          <div className='flex justify-center items-center flex-col w-[100%]'>
            {products && products.map((prod) => (
              <div className='border-b-[0.1px] w-[90%] border-[#b9b8b7] py-[2%] flex justify-evenly items-center' key={prod.size.id}>
                <div className='flex justify-evenly items-center w-[100%]'>
                
                  <div className='h-[150px] w-[130px]'>
                    <img src={`http://127.0.0.1:8000/api/storage/${prod.product.media1}`} className='object-cover w-[100%] h-[100%]' alt={prod.product.productName}></img>
                  </div>
                  <div className='flex flex-col justify-start items-start leading-[1] w-[20%]'>
                    <p className='text-[18px]'>{prod.product.productName}</p>
                    <p className='text-[15px]'>{prod.product.productColor}, {prod.size.size}</p>
                  </div>
                  <div>
                    <p className='text-[15px]'>{prod.product.productPrice} USD</p>
                  </div>
                  <div className='h-[25px] border-[0.5px] border-[black] rounded-full flex items-center w-[8%] justify-evenly'>
                    <button onClick={() => handleDecrease(prod.product.id, prod.size.id)} className='w-[30%] border-r-[0.5px] h-[100%] text-[#E79E7F] border-[#131e32] hover:text-[#d58360] text-[15px]'>-</button>
                    <p className='w-[30%] flex items-center justify-center h-[100%]'>{findQuantity(prod.product.id, prod.size.id)}</p>
                    <button onClick={() => handleIncrease(prod.product.id, prod.size.id)} className='w-[30%] border-l-[0.5px] h-[100%] text-[#E79E7F] border-[#131e32] hover:text-[#d58360]'>+</button>
                  </div>
                  <div className='w-[15%] flex items-center justify-center'>
                    <p className='text-[15px] text-center w-[100%]'>{prod.product.productPrice * findQuantity(prod.product.id, prod.size.id)} USD</p>
                  </div>
                  <div className='w-[20px] h-[20px]'>
                    <BsTrash3Fill onClick={() => handleRemove(prod.product.id, prod.size.id)} className='text-[#E79E7F] cursor-pointer w-[100%] h-[100%] hover:text-[#f5baa1]' />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className='h-[75vh] w-[30%] border-[1px] border-[#131e32] flex justify-between flex-col'>
        <div className='w-[100%] flex items-center justify-center bg-[#131e32] h-[40px]'>
          <p className='text-[20px] text-white font-[FahKwang]'>ORDER SUMMARY</p>
        </div>
        <div className='px-[2%]'>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Subtotal:</p>
            <p className='text-[15px]'>{subtotal} USD</p>
          </div>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Shipping To:</p>
            <div className='dropdown-container w-[40%]'>
              <select
                className='custom-select cursor-pointer w-[100%] text-[0.8vw] xl:text-[15px] h-[40px] bg-[#EEEEEE] border-[0.5px] px-[5%] border-black'
                value={selectedCountry}
                onChange={handleCountryChange}
              >
               
                {countries.map((count) => (
                  <option key={count.id} value={count.id}>
                    {count.country_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Shipping Method:</p>
            <p className='text-[15px]'>---</p>
          </div>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Shipping Fee:</p>
            <p className='text-[15px]'>{countryPrice} USD</p>
          </div>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Tax:</p>
            <p className='text-[15px]'>0 USD</p>
          </div>
          <div className='w-[100%] px-[1%] flex justify-between items-center h-[80px]'>
            <p className='text-[18px]'>Total:</p>
            <p className='text-[15px]'>363 USD</p>
          </div>
        </div>
        <div className='flex items-center justify-center'>
          <p className='text-center text-[18px]'>
            100% Satisfaction Guaranteed. <br />
            If for any reason you were not completely satisfied with your purchase, you can request for an exchange within 15 days. <br />
            <a className='text-[#E79E7F] cursor-pointer'>Click here to check our exchange policy</a>
          </p>
        </div>
        <div className='flex justify-center items-center h-[70px]'>
          <button className='text-white w-[100%] hover:bg-[#2f4672] h-[100%] bg-[#676f98] font-[FahKwang] hover:text-[#E79E7F] text-center text-[20px]'>CHECKOUT</button>
        </div>
      </div>
    </div>
  );
}

export default CartComponent;
