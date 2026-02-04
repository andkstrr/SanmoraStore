import { useState } from "react";
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import Category from './sections/Category.jsx';
import Types from './sections/Types.jsx';
import Services from './sections/Services.jsx';
import ProductsGrid from './sections/ProductsGrid.jsx';
import Banner from './sections/Banner.jsx';
import Testimonials from './sections/Testimonials.jsx';
import SocialMedia from "./sections/SocialMedia.jsx";
import Clients from './sections/Clients.jsx';
import Footer from './sections/Footer.jsx';
import FloatingButton from "./components/FloatingButton.jsx";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Hero />
      <Category />
      <Types />
      <Services />
      <ProductsGrid />
      <Banner />
      <Testimonials />
      <SocialMedia />
      <Clients />
      <FloatingButton />
      <Footer />
    </>
  );
}

export default App;
