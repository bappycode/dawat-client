import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeading } from "@/components/dashboard/page-heading";
import { ContactDetails } from "@/components/layout/contact-details";

export const metadata: Metadata = { title: "Contact | Dawat Co", description: "Send the Dawat Co team a message." };

const ContactPage = () => (
  <section className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
    <div className="space-y-6">
      <PageHeading title="Contact" accent="us" description="Questions about the site, or want to cater with us? Write to us." />
      <div className="rounded-card bg-sand p-5 text-ink-soft">
        <p className="font-bold text-ink">Planning an event?</p>
        <p className="mt-1">Ask Dawat Assistant for package ideas, or send a booking request from a package page.</p>
      </div>
      <div className="rounded-card bg-sand p-5">
        <p className="mb-3 font-bold text-ink">Reach us directly</p>
        <ContactDetails />
      </div>
    </div>
    <ContactForm />
  </section>
);

export default ContactPage;
