"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { aboutHighlights, aboutParagraphs } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-pad scroll-mt-28 bg-white">
      <div className="page-wrap grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <div className="shell">
            <div className="shell-inner relative aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,#f2662b_0%,#055056_52%,#06202b_100%)]" />
              <div className="brand-pattern absolute inset-0 opacity-[0.14]" />
              <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.28),transparent_42%),radial-gradient(circle_at_78%_78%,rgba(242,102,43,0.28),transparent_40%)]" />
              <div className="relative z-10 flex h-full flex-col items-center justify-center p-10 text-center">
                <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-[1.6rem] bg-[var(--accent)] shadow-[0_18px_40px_rgba(6,32,43,0.22)]">
                  <Image
                    src="/brand/mark-dark.png"
                    alt=""
                    width={72}
                    height={104}
                    className="h-[4.5rem] w-auto object-contain"
                  />
                </div>
                <p className="card-title card-title-light">Founder portrait</p>
                <p className="body-copy body-copy-light mt-3 max-w-[260px]">
                  Placeholder until the brand portrait is ready.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div {...(reduce ? {} : fadeUp)} className="md:col-span-7">
          <h2 className="section-title">About Flavus Capital</h2>
          <div className="mt-7 max-w-[58ch] space-y-4">
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="body-copy copy-justify w-full !text-[1.15rem] md:!text-[1.25rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-3">
            {aboutHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={stagger(index)}
                className="border-t border-[var(--line)] pt-6 text-center sm:text-left"
              >
                <div className="icon-bubble icon-bubble-accent mx-auto mb-5 sm:mx-0">
                  <SiteIcon name={item.icon} weight="regular" />
                </div>
                <h3 className="card-title text-pretty !text-[1.35rem] md:!text-[1.5rem]">
                  {item.title}
                </h3>
                <p className="body-copy mt-3 w-full">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
