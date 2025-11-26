 
//  export default function Home() {
//     return(<div>
//         <h1>This is the Home Page</h1>
//     </div>;
//  )       

import Category from "../components/Category";
import Description from "../components/Description";
import Features from "../components/Features";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";

 const Home = () => {
    return(
        <section>
           <HeroSection />
           <Category/>
           <Features />
           <Description />
           <Footer />
           
        </section>
    )
 }

 export default Home;

 //useState
 //url('https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/women-fashion-free-img.jpg')]
//[url('https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/men-fashion-free-img.jpg')]
//bg-[url('https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/footwear-free-img.jpg')]
