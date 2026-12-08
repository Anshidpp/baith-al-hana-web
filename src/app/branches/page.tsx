import type { Metadata } from 'next';
import './branches.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BranchesSections from '@/components/branches/BranchesSections';

export const metadata: Metadata = { title: 'Branches | Baith Al Hana' };

export default function BranchesPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main><BranchesSections /></main>
      <Footer />
    </>
  );
}
