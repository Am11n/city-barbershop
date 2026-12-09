import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';
import BookingDrawer from './components/BookingDrawer';
import MobileBookBar from './components/MobileBookBar';
import ScrollPole from './components/ScrollPole';
import RopeDivider from './components/RopeDivider';
import { BookingProvider } from './context/BookingContext';
import { LanguageProvider } from './i18n/LanguageContext';

function Page() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <SEO />
      <Header />
      <ScrollPole />
      <main>
        <Hero />
        <Services />
        <RopeDivider />
        <Team />
        <RopeDivider />
        <Gallery />
        <RopeDivider />
        <Reviews />
        <RopeDivider />
        <Contact />
      </main>
      <Footer />
      <MobileBookBar />
      <BookingDrawer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <Page />
      </BookingProvider>
    </LanguageProvider>
  );
}
