import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import Clients from '../components/Clients';
import WhyChooseUs from '../components/WhyChooseUs';
import About from '../components/About';
import TechStack from '../components/TechStack';
import Process from '../components/Process';
import CTABanner from '../components/CTABanner';
import Pricing from '../components/Pricing';
import Blog from '../components/Blog';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ThemeToggle from '../components/ThemeToggle';

const Index = () => {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A') {
        const href = target.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <ThemeToggle />
      <main>
        <section id="home"><Hero /></section>
        <section id="services"><Services /></section>
        <section id="portfolio"><Portfolio /></section>
        <section id="testimonials"><Testimonials /></section>
        <section id="clients"><Clients /></section>
        <section id="why-choose"><WhyChooseUs /></section>
        <section id="about"><About /></section>
        <section id="tech-stack"><TechStack /></section>
        <section id="process"><Process /></section>
        <CTABanner />
        <section id="pricing"><Pricing /></section>
        <section id="blog"><Blog /></section>
        <section id="faq"><FAQ /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
