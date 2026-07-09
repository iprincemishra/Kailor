"use client"

import Navbar from "@/components/layout/navbar";
import About from "@/components/sections/about";
import Hero from "@/components/sections/hero";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import Services from "@/components/sections/services";
import Gallery from "@/components/sections/gallery";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const lenisRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 300);
    }

    lenisRef.current?.lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => gsap.ticker.remove(update);
  }, []);

  useGSAP(
    () => {
      const animatedSections = document.querySelectorAll(".scroll-rotate-section");
      const heroContainer = document.querySelector(".hero-container");
      const aboutSection = animatedSections[1];

      animatedSections.forEach((section, index) => {
        const container = section.querySelector(".mine-container");

        if (container) {
          gsap.to(container, {
            rotation: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            }
          });

          if (index === animatedSections.length - 1) return;

          ScrollTrigger.create({
            trigger: section,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
          });
        }
      });

      if (heroContainer && aboutSection) {
        gsap.to(heroContainer, {
          filter: "blur(12px)",
          scale: "0.9",
          ease: "none",
          scrollTrigger: {
            trigger: aboutSection,
            start: "top 80%",
            end: "top 30%",
            scrub: true,
          }
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <>
      <Navbar />
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      <main className="bg-background text-text-primary" ref={containerRef}>
        <section className="scroll-rotate-section relative overflow-visible bg-black/50">
          <div className="mine-container hero-container">
            <Hero />
          </div>
        </section>
        <section id="about" className="scroll-rotate-section relative overflow-visible">
          <div className="mine-container scale-[0.8] origin-bottom will-change-transform">
            <About />
          </div>
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="gallery">
          <Gallery />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}