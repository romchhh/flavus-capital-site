"use client";

import { motion, useReducedMotion } from "motion/react";
import { aboutHighlights, aboutParagraphs } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-pad scroll-mt-28 bg-white">
      <div className="page-wrap">
        <motion.div {...(reduce ? {} : fadeUp)}>
          <h2 className="section-title">About Flavus Capital</h2>
          <div className="mt-7 max-w-[68ch] space-y-4">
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
