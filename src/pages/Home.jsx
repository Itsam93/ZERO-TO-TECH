import { MotionConfig } from "framer-motion";

import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

const Home = () => (
  <MotionConfig reducedMotion="user">
    <main className="overflow-hidden bg-white text-slate-900">
      <Hero />
      <Courses />
      <Testimonials />
      <CTA />
    </main>
  </MotionConfig>
);

export default Home;
