import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import ProductsPerSubcategory from '../Components/ProductsPerSubcategory/ProductsPerSubcategory'
import Footer from '../Components/Footer/Footer'

function ProductsPerSubcategoryPage() {

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  
  return (
    <div>
        <div>
            <Navbar/>
        </div>
        <div>
            <ProductsPerSubcategory/>
        </div>
        <div>
            <Footer/>
        </div>
    </div>
  )
}

export default ProductsPerSubcategoryPage