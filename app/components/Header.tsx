"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { List, X, WhatsappLogo } from "@phosphor-icons/react";
import { site, whatsappUrl } from "@/lib/site";
import { useEnquiry } from "./EnquiryProvider";
import EnquiryArrow from "./EnquiryArrow";
import BrandLogo from "./BrandLogo";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#health-check", label: "Health Check" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-5 pt-5 md:px-8 md:pt-6">
        <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between gap-2 rounded-full bg-[var(--accent)] px-3 shadow-[0_16px_40px_rgba(242,102,43,0.28)] ring-1 ring-white/20 sm:gap-3 sm:px-4 md:h-[82px] md:px-8">
          <Link
            href="#home"
            onClick={close}
            className="flex min-w-0 items-center"
            aria-label={site.name}
          >
            <BrandLogo
              variant="light"
              priority
              className="h-7 w-auto max-w-[min(46vw,11.5rem)] object-contain object-left sm:h-8 sm:max-w-none md:h-10"
            />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[1.05rem] font-medium text-white/85 transition-colors duration-300 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-2.5">
            <button
              type="button"
              onClick={() => openEnquiry("general")}
              aria-label="Enquire"
              className="group inline-flex items-center justify-between gap-2 rounded-full bg-white py-1 pr-1 pl-1 text-sm font-semibold text-[var(--ink)] transition-all duration-300 hover:bg-white/90 active:scale-[0.98] min-[380px]:pl-3.5 sm:min-w-[9.5rem] sm:gap-3 sm:py-1.5 sm:pr-1.5 sm:pl-5 sm:text-[1.05rem]"
            >
              <span className="hidden min-[380px]:inline">Enquire</span>
              <EnquiryArrow
                size="sm"
                className="ml-auto transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <a
              href={whatsappUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2.5 rounded-full bg-white px-5 py-3 text-[1.05rem] font-semibold text-[var(--ink)] transition-all duration-300 hover:bg-white/90 active:scale-[0.98] md:inline-flex"
            >
              <WhatsappLogo weight="fill" className="h-5 w-5" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? (
                <X className="h-6 w-6" weight="light" />
              ) : (
                <List className="h-6 w-6" weight="light" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="flex h-full flex-col px-6 pb-10 pt-28">
            <nav className="flex flex-1 flex-col">
              {nav.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="display border-b border-[var(--line)] py-5 text-3xl text-[var(--ink)]"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  close();
                  openEnquiry("general");
                }}
                className="group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[var(--surface-soft)] py-2 pr-2 pl-7 text-base font-semibold text-[var(--ink)]"
              >
                Send an enquiry
                <EnquiryArrow className="ml-auto transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={whatsappUrl("general")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-4 text-base font-semibold text-white"
              >
                <WhatsappLogo weight="fill" className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
