import FeaturedTours from './components/FeaturedTours.jsx';
import Footer from './components/Footer.jsx';
import GalleryTabs from './components/Gallery.jsx';
import Header from './components/Header.jsx';
import HeroSlider from './components/HeroSlider.jsx';
import PopuLarDestinationInternational from './components/PopularDestinationsInternational.jsx';
import PopularHotels from './components/PopularHotels.jsx';
import ServicesAndDestinations from './components/Services.jsx';

export default function App(){
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <ServicesAndDestinations />
        <PopuLarDestinationInternational />
        <FeaturedTours />
        <GalleryTabs />
        <PopularHotels />
      </main>
      <Footer />
    </>
  );
}
