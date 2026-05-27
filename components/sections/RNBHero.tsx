"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const SilkPetalScene = dynamic(() => import("@/components/three/SilkPetalScene").then((mod) => mod.SilkPetalScene), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(216,187,128,.18),transparent_58%)]" />
});

const fragments = ["stay close", "slow burn", "do you still feel it?", "after midnight"];

export function RNBHero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.35], [0, -110]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.34]);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-midnight to-transparent" />
      <div className="container-luxe relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <motion.div style={{ y, opacity }} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
          <p className="text-xs uppercase tracking-[0.6em] text-champagne/78">Luxury R&B / Soul</p>
          <h1 className="mt-5 font-serif text-[18vw] leading-[0.78] tracking-[-0.08em] text-cream md:text-[11rem] lg:text-[9.5rem]">
            SAINT AMARI
          </h1>
          <p className="lyric-italic mt-7 max-w-2xl text-3xl leading-tight text-rose md:text-5xl">
            Songs for the ones who still feel everything.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/music" className="magnetic-button rounded-full bg-champagne px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.28em] text-midnight">
              Listen
            </Link>
            <Link href="/listening-room" className="magnetic-button rounded-full border border-champagne/35 px-7 py-4 text-center text-xs uppercase tracking-[0.28em] text-champagne">
              Enter Listening Room
            </Link>
            <Link href="#newsletter" className="magnetic-button rounded-full border border-rose/35 px-7 py-4 text-center text-xs uppercase tracking-[0.28em] text-rose">
              Join the List
            </Link>
          </div>
        </motion.div>
        <div className="relative min-h-[430px] lg:min-h-[620px]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(216,187,128,.18),transparent_60%)] blur-2xl" />
          <SilkPetalScene />
          {fragments.map((fragment, index) => (
            <motion.p
              key={fragment}
              className="lyric-italic absolute text-xl text-cream/50 md:text-2xl"
              style={{ top: `${18 + index * 18}%`, left: `${index % 2 ? 62 : 8}%` }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.14 }}
            >
              {fragment}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
