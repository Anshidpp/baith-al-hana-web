import type { Metadata } from 'next';
import './about.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutSections from '@/components/about/AboutSections';

export const metadata: Metadata = { title: 'About | Baith Al Hana' };

export default function AboutPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main><AboutSections /></main>
      <Footer />
    </>
  );
}
