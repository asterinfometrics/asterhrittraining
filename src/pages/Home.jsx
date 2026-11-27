import Hero from '../sections/Hero';
import TrustBanner from '../sections/TrustBanner';
import EmpoweringShowcase from '../sections/EmpoweringShowcase';
import CourseHighlights from '../sections/CourseHighlights';
import TrainingPrograms from '../sections/TrainingPrograms';
import SoftwareToolsMarquee from '../sections/SoftwareToolsMarquee';
import Benefits from '../sections/Benefits';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <main className="main-content">
      {/* 1st Section: Hero */}
      <Hero />

      {/* 2nd Section: Zolvit Style Action Cards & Brand Moving Carousel */}
      <TrustBanner />

      {/* 4th Section: Mission Title & Scroll Pinned Laptop Track Showcase */}
      <EmpoweringShowcase />

      {/* Subsequent Course Tracks */}
      <CourseHighlights />
      <TrainingPrograms />
      <SoftwareToolsMarquee />
      <Benefits />
      <Testimonials />
      <FAQ />
      <Contact />
    </main>
  );
};

export default Home;
