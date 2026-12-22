import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contactInfo } from "@/lib/contact-info";

const linkClass = "font-semibold text-ink transition-colors hover:text-emerald";

// The contact lines (email, phone, address, opening hours). Used in the footer and on the Contact page.
export const ContactDetails = () => (
  <ul className="flex flex-col gap-3 text-[14.5px]">
    <li className="flex items-start gap-2.5">
      <Mail className="mt-0.5 size-4 shrink-0 text-emerald" aria-hidden="true" />
      <a href={`mailto:${contactInfo.email}`} className={`${linkClass} break-all`}>
        {contactInfo.email}
      </a>
    </li>
    <li className="flex items-start gap-2.5">
      <Phone className="mt-0.5 size-4 shrink-0 text-emerald" aria-hidden="true" />
      <a href={`tel:${contactInfo.phone}`} className={linkClass}>
        {contactInfo.phoneText}
      </a>
    </li>
    <li className="flex items-start gap-2.5 text-ink-soft">
      <MapPin className="mt-0.5 size-4 shrink-0 text-emerald" aria-hidden="true" />
      <span>{contactInfo.address}</span>
    </li>
    <li className="flex items-start gap-2.5 text-ink-soft">
      <Clock className="mt-0.5 size-4 shrink-0 text-emerald" aria-hidden="true" />
      <span>{contactInfo.hours}</span>
    </li>
  </ul>
);
