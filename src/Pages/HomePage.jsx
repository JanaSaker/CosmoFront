import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'
import Banner from '../Components/Home/Banner'
import CollectionCarousel from '../Components/Home/CollectionCarousel'
import CollectionImages from '../Components/Home/CollectionImages'
import Characteristics from '../Components/Home/Characteristics'

function HomePage() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div >
        <div>
            <Navbar/>
        </div>
        <div>
          <Banner/>
        </div>
        <div>
         <CollectionCarousel/>
        </div>
        <div>
          <CollectionImages/>
        </div>
        <div>
          <Characteristics/>
        </div>
        <div>
            <Footer/>

        </div>
    </div>
  )
}

export default HomePage