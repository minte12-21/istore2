import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import JoinCta from '@/components/JoinCta';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  return (
    <main className="app">
      <Header />
      <Hero />
      <Stats />
      <JoinCta />
      <BottomNav />
    </main>
  );
}