"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { firm, nav, whatsappLink } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="hidden bg-maroon-deep text-[13px] text-white/85 md:block">
        <div className="mx-auto flex max-w-page items-center justify-between px-6 py-2">
          <p>{firm.tagline}</p>
          <p className="flex items-center gap-6">
            <a href={firm.phoneHref} className="hover:text-white">{firm.phone}</a>
            <a href={`mailto:${firm.email}`} className="hover:text-white">{firm.email}</a>
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-page items-center justify-between px-6 py-3.5">
        <Link href="/" aria-label={`${firm.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`border-b-2 py-1 text-[15px] font-medium transition-colors ${active(n.href) ? "border-maroon text-maroon" : "border-transparent text-ink hover:text-maroon"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/consultation" className="btn btn-primary">Request Legal Assistance</Link>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 text-maroon lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-7 w-7" />
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[68px] z-50 flex flex-col overflow-y-auto bg-maroon-deep px-6 pb-8 pt-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className="border-b border-white/15 py-4 font-serif text-3xl text-white"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 grid gap-3">
            <Link href="/consultation" className="btn bg-white text-maroon hover:bg-soft">Request Legal Assistance</Link>
            <a href={firm.phoneHref} className="btn border border-white/40 text-white hover:bg-white/10">Call {firm.phone}</a>
            <a href={whatsappLink()} className="btn border border-white/40 text-white hover:bg-white/10">Message on WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}
