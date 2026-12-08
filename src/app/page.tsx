import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import Products from '@/components/Products';
import { Promo, Why, Journey, Newsletter } from '@/components/Sections';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero /><Categories /><Products /><Promo /><Why /><Journey /><Newsletter />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
