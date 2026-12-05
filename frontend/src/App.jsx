import React, { Component, Suspense, lazy, useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Skills from './Pages/Skills'
import Projects from './Pages/Projects'
import Contact from './Pages/Contact'
import Footer from './Components/Footer'

const ProceduralScaleFluidBackground = lazy(() =>
  import('./Components/ProceduralScaleFluidBackground')
)

const BackgroundFallback = () => (
  <div className="fixed inset-0 -z-10 pointer-events-none bg-[#030303]" />
)

class BackgroundErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <BackgroundFallback />;
    }
    return this.props.children;
  }
}

export default function App() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    }

    const lenis = new Lenis({
      duration: 0.75,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Synchronize anchor links (#home, #about, #skills, #projects, #contact) with Lenis smooth scroll
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const id = target.getAttribute('href');
        if (id && id.length > 1) {
          const element = document.querySelector(id);
          if (element) {
            e.preventDefault();
            lenis.scrollTo(element, { offset: -60, duration: 1.2 });
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060d1a]/20 text-slate-100">
      <BackgroundErrorBoundary>
        <Suspense fallback={<BackgroundFallback />}>
          <ProceduralScaleFluidBackground />
        </Suspense>
      </BackgroundErrorBoundary>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer theme="dark" />
    </div>
  )
}