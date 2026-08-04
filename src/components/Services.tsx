"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Cpu, Globe, Smartphone } from "lucide-react";
import { useRef } from "react";

const services = [
  { title: "Web Development", desc: "Blazing-fast, pixel-perfect web platforms built for scale.", Icon: Globe },
  { title: "Mobile Apps", desc: "Native-grade iOS & Android experiences that feel effortless.", Icon: Smartphone },
  { title: "Custom AI Solutions", desc: "Bespoke intelligence layers engineered for real business impact.", Icon: Cpu },
];

function SpotlightCard({ title, desc, Icon }: { title: string; desc: string; Icon: typeof Globe }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rX = useSpring(0, { stiffness: 200, damping: 20 });
  const rY = useSpring(0, { stiffness: 200, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(400px circle at ${mx}px ${my}px, rgba(255,255,255,0.12), rgba(255,255,255,0.02) 40%, transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    rY.set(((x / rect.width) - 0.5) * 14);
    rX.set(((y / rect.height) - 0.5) * -14);
  };

  const onLeave = () => {
    rX.set(0);
    rY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-white/25"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
        <div className="mb-6 inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-3">
          <Icon size={22} strokeWidth={1.5} className="text-white" />
        </div>
        <h3 className="mb-2 text-lg font-medium tracking-tight text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-white/50">{desc}</p>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/0 transition-all duration-300 group-hover:ring-white/10" />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-4 text-4xl font-semibold tracking-tight md:text-5xl"
        >
          Our Expertise
        </motion.h2>
        <p className="mb-14 max-w-xl text-white/40">Precision-engineered digital products for the next generation of software.</p>
        <div className="grid gap-6 [perspective:1000px] md:grid-cols-3">
          {services.map((s) => (
            <SpotlightCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
