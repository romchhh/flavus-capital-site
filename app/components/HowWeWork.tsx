"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { processSteps } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";

export default function HowWeWork() {
  const reduce = useReducedMotion();

  return (
    <section className="section-pad bg-white">
      <div className="page-wrap">
        <motion.div
          {...(reduce ? {} : fadeUp)}
          className="mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl">
            <h2 className="section-title">How We Work</h2>
            <p className="mt-3 text-xl font-semibold text-[var(--ink)] md:text-2xl">
              A Clear Process, From Brief to Completion
            </p>
            <p className="section-lead copy-justify">
              We bring structure to each property decision, with clear advice and
              coordinated support at every stage.
            </p>
          </div>
          <Image
            src="/brand/key.png"
            alt=""
            width={220}
            height={164}
            className="hidden h-24 w-auto opacity-90 md:block"
            aria-hidden
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={stagger(index, 0.1)}
              whileHover={reduce ? undefined : { y: -6 }}
              className="relative border-t border-[var(--line)] pt-8 text-center md:text-left"
            >
              <div className="icon-bubble icon-bubble-ink mx-auto mb-6 md:mx-0">
                <SiteIcon name={step.icon} weight="regular" />
              </div>
              <h3 className="card-title">{step.title}</h3>
              <p className="body-copy mt-3.5 w-full">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
