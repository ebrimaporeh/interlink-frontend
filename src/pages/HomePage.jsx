import { useState, useEffect } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { EnrollModal } from "../components/common/EnrollModal.jsx";
import { HeroSection } from "../components/sections/HeroSection.jsx";
import { AboutSection } from "../components/sections/AboutSection.jsx";
import { WhySection } from "../components/sections/WhySection.jsx";
import { CoursesSection } from "../components/sections/CoursesSection.jsx";
import { GallerySection } from "../components/sections/GallerySection.jsx";
import { TestimonialsSection } from "../components/sections/TestimonialsSection.jsx";
import { BlogSection } from "../components/sections/BlogSection.jsx";
import { TeamSection } from "../components/sections/TeamSection.jsx";
import { ContactSection } from "../components/sections/ContactSection.jsx";
import { Footer } from "../components/sections/Footer.jsx";
import { useFadeUp } from "../hooks/useFadeUp.js";

export default function HomePage() {
  const [enrollCourse, setEnrollCourse] = useState(null);

  useFadeUp();

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") setEnrollCourse(null); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {/* <Nav /> */}
      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <CoursesSection onEnroll={setEnrollCourse} />
        <GallerySection />
        <TestimonialsSection />
        <BlogSection />
        <TeamSection />
        <ContactSection />
      </main>
      {/* <Footer /> */}
      {enrollCourse && <EnrollModal course={enrollCourse} onClose={() => setEnrollCourse(null)} />}
    </>
  );
}