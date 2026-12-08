import type { Metadata } from 'next';
import './careers.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CareersSections from '@/components/careers/CareersSections';

export const metadata: Metadata = { title: 'Careers | Baith Al Hana' };

export default function CareersPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main><CareersSections /></main>
      <Footer />
    </>
  );
}
