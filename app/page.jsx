import { OrderProvider } from '@/components/Order';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import WhyUs from '@/components/WhyUs';
import Coffees from '@/components/Coffees';
import HowItWorks from '@/components/HowItWorks';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import Founder from '@/components/Founder';
import MobileBar from '@/components/MobileBar';
import OfferBar from '@/components/OfferBar';
import OfferPopup from '@/components/OfferPopup';
import Offers from '@/components/Offers';
import Footer from '@/components/Footer';
import StickyOrder from '@/components/StickyOrder';

export default function Home() {
  return (
    <OrderProvider>
      <OfferBar />
      <Header />
      <main id="top">
        <Hero />
        <TrustStrip />
        <WhyUs />
        <Coffees />
        <Offers />
        <HowItWorks />
        <Reviews />
        <Faq />
        <FinalCta />
        <Founder />
      </main>
      <Footer />
      <StickyOrder />
      <MobileBar />
      <OfferPopup />
    </OrderProvider>
  );
}
