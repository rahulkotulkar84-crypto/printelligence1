import Header from '../components/Header';
import Hero from '../components/Hero';
import Showcase from '../components/Showcase';
import ProductConfigurator from '../components/ProductConfigurator';
import Portfolio from '../components/Portfolio';
import AIAssistant from '../components/AIAssistant';
import PricingCalculator from '../components/PricingCalculator';
import Footer from '../components/Footer';

export default function Page(){ return (
  <main>
    <Header />
    <Hero />
    <Showcase />
    <ProductConfigurator />
    <Portfolio />
    <AIAssistant />
    <PricingCalculator />
    <Footer />
  </main>
) }
