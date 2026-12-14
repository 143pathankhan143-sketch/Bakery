import { CartProvider } from './hooks/useCart'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import HeroShell from './components/HeroShell'
import ProductsSection from './components/ProductsSection'
import BulkOrdersSection from './components/BulkOrdersSection'
import OffersSection from './components/OffersSection'
import AboutSection from './components/AboutSection'
import WhyUsSection from './components/WhyUsSection'
import ReviewsSection from './components/ReviewsSection'
import GallerySection from './components/GallerySection'
import LocationSection from './components/LocationSection'
import ContactSection from './components/ContactSection'
import CartDrawer from './components/CartDrawer'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-cream text-chocolate">
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <main id="main" className="flex-1">
          <HeroShell />
          <ProductsSection />
          <BulkOrdersSection />
          <OffersSection />
          <AboutSection />
          <WhyUsSection />
          <ReviewsSection />
          <GallerySection />
          <LocationSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CartDrawer />
        <BackToTop />
      </div>
    </CartProvider>
  )
}
