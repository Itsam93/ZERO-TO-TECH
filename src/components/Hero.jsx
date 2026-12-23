import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PUBLIC_API from "@/services/publicApi";

// Transparent PNGs in public/images/
const SCENE = "/images/workspace.png";
const PEOPLE = "/images/students.png";

const defaults = {
  title: "Build Skills That Create Income Online",
  description:
    "Learn practical digital skills for freelancing, remote work, content creation and online business.",
};

const cards = [
  { to: "/courses", label: "Explore courses", side: "left-3 sm:left-8", x: -200 },
  { to: "/register", label: "Start learning", side: "right-3 sm:right-8", x: 200 },
];

const Hero = () => {
  const [hero, setHero] = useState(defaults);

  useEffect(() => {
    let mounted = true;
    PUBLIC_API.get("/cms/hero")
      .then((res) => {
        const data = res?.data?.data?.[0];
        if (mounted && data) setHero({ ...defaults, ...data });
      })
      .catch((err) => console.error("Hero content failed to load:", err));
    return () => {
      mounted = false;
    };
  }, []);

  const words = hero.title.split(" ");
  const accent = words.splice(-2).join(" ");

  return (
    <section className="relative h-[100svh] min-h-[660px] overflow-hidden bg-white">
      <style>{`@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");`}</style>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-20 mx-auto max-w-4xl px-6 pt-28 text-center"
      >
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          {words.join(" ")}
          <span className="block font-['Great_Vibes',cursive] text-[1.25em] font-normal text-blue-600">
            {accent}
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">{hero.description}</p>
      </motion.div>

      <img
        src={SCENE}
        alt=""
        className="absolute bottom-[18%] left-1/2 h-[36%] max-w-[94%] -translate-x-1/2 object-contain object-bottom"
      />
      <div className="absolute -left-1/4 -right-1/4 bottom-0 h-[20%] rounded-t-[100%] bg-blue-950" />

      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] z-30 flex h-[26%] justify-center">
        <motion.img
          src={PEOPLE}
          alt=""
          initial={{ opacity: 0, scale: 3.5, y: "45%" }}
          animate={{ opacity: 1, scale: 1, y: "0%" }}
          transition={{ duration: 3, delay: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="h-full max-w-full origin-bottom object-contain"
        />
      </div>

      {cards.map((card) => (
        <motion.div
          key={card.to}
          initial={{ opacity: 0, x: card.x }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`absolute bottom-6 z-40 ${card.side}`}
        >
          <Link to={card.to} className="block rounded-xl bg-white px-5 py-4 text-sm font-semibold shadow-xl hover:text-blue-600">
            {card.label} →
          </Link>
        </motion.div>
      ))}
    </section>
  );
};

export default Hero;
