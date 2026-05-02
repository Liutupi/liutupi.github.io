import React, { Suspense } from 'react';
import { NavBar } from './components/NavBar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { AudioProvider } from './components/AudioContext';

const GraduateSection = React.lazy(() => import('./components/GraduateSection').then(module => ({ default: module.GraduateSection })));
const PodcastSection = React.lazy(() => import('./components/PodcastSection').then(module => ({ default: module.PodcastSection })));
const MediaLibrary = React.lazy(() => import('./components/MediaLibrary').then(module => ({ default: module.MediaLibrary })));
const PhotographySection = React.lazy(() => import('./components/PhotographySection').then(module => ({ default: module.PhotographySection })));
const MessageBoard = React.lazy(() => import('./components/MessageBoard').then(module => ({ default: module.MessageBoard })));

const LoadingFallback = () => (
  <div className="py-20 flex justify-center items-center text-gray-500">
    <div className="animate-spin h-8 w-8 border-4 border-neon-cyan border-t-transparent rounded-full mr-3"></div>
    加载中...
  </div>
);

function App() {
  return (
    <AudioProvider>
      <div className="min-h-screen bg-space-black text-gray-100 font-sans selection:bg-neon-cyan selection:text-black">
        <NavBar />
        <main>
          <HeroSection />
          <Suspense fallback={<LoadingFallback />}>
            <GraduateSection />
          </Suspense>
          <Suspense fallback={<LoadingFallback />}>
            <PodcastSection />
          </Suspense>
          <Suspense fallback={<LoadingFallback />}>
            <MediaLibrary />
          </Suspense>
          <Suspense fallback={<LoadingFallback />}>
            <PhotographySection />
          </Suspense>
          <Suspense fallback={<LoadingFallback />}>
            <MessageBoard />
          </Suspense>
        </main>
        <Footer />
      </div>
    </AudioProvider>
  );
}

export default App;