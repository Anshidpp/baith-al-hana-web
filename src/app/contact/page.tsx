import type { Metadata } from 'next';
import './contact.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSections from '@/components/contact/ContactSections';

export const metadata: Metadata = { title: 'Contact | Baith Al Hana' };

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main><ContactSections /></main>
      <Footer />
    </>
  );
}
