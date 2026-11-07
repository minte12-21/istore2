import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Progress from '@/components/Progress';
import JoinCta from '@/components/JoinCta';
import Features from '@/components/Features';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  return (
    <main className="app">
      <Header />
      <Hero />
      <Stats />
      <JoinCta />
      <Features />
      <div style={{ paddingTop: 14 }}>
        <Progress />
      </div>
      <BottomNav />
    </main>
  );
}