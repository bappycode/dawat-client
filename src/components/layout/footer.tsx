import Link from "next/link";
import type { ReactNode } from "react";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { navLinks } from "@/lib/nav-links";
import { ContactDetails } from "./contact-details";
import { Wordmark } from "./logo";
import { NewsletterForm } from "./newsletter-form";

const socialLinks = [
  { label: "X", href: "https://x.com/Khairul1473", Icon: FaXTwitter },
  { label: "Facebook", href: "https://facebook.com/khairul.islam.bappy.498687", Icon: FaFacebookF },
];

const FooterColumn = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="flex flex-col gap-2.5 text-[14.5px]">
    <b className="text-ink">{title}</b>
    {children}
  </div>
);

export const Footer = () => {
  return (
    <footer className="bg-linear-180/srgb from-sand to-sand-deep">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 pb-7">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex flex-1 basis-[280px] flex-col gap-3.5">
            <Wordmark size="lg" />
            <p className="max-w-[300px] text-[14.5px] leading-relaxed text-ink-soft">
              Catering made simple. Find a package, book your event, and pay after the feast.
            </p>
            <NewsletterForm />
          </div>

          <FooterColumn title="Quick links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-semibold text-ink transition-colors hover:text-emerald"
              >
                {link.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact">
            <ContactDetails />
            <Link href="/contact" className="font-semibold text-ink transition-colors hover:text-emerald">
              Send us a message
            </Link>
          </FooterColumn>

          <FooterColumn title="Follow us">
            <div className="flex gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full bg-white text-ink transition-colors hover:text-emerald"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </FooterColumn>
        </div>

        <div className="mt-9 border-t border-sand-line pt-5 text-[13px] text-ink-soft">
          © {new Date().getFullYear()} Dawat Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
