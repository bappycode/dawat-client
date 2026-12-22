import { CalendarX, CreditCard, HandCoins, LayoutDashboard, ReceiptText, ShieldCheck, SlidersHorizontal, Star, UtensilsCrossed } from "lucide-react";

// Text shown on more than one public page (home and about)
export const bookingSteps = [
  { title: "Choose a package", text: "Compare menus and prices per person, and read what other customers said." },
  { title: "Send your request", text: "Tell the caterer the date, place and number of guests. You see the total before you send it." },
  { title: "Confirm your booking", text: "The caterer accepts or rejects, and you follow the progress from your dashboard." },
  { title: "Enjoy, then pay", text: "Pay by card after the event, then leave a review." },
];

// "Why choose Dawat Co"
export const reasons = [
  { title: "Verified catering partners", text: "Caterers are added or approved by our admin. Nobody can make themselves one.", icon: ShieldCheck },
  { title: "Flexible packages", text: "Weddings, birthdays, corporate and family events. Pick your guest count and see the price change.", icon: SlidersHorizontal },
  { title: "Transparent pricing", text: "A fixed price per person. You see the total before you send a request.", icon: ReceiptText },
  { title: "Easy booking management", text: "Follow every booking, update and payment from one dashboard.", icon: LayoutDashboard },
  { title: "Secure online payments", text: "Pay by card on Stripe, and only after your event is completed.", icon: CreditCard },
];

// The strip under the home page hero
export const trustPoints = [
  { title: "Pay after the event", text: "No advance payment is taken.", icon: HandCoins },
  { title: "Cancel while pending", text: "Change your mind before the caterer replies.", icon: CalendarX },
  { title: "See every dish", text: "Full menus are shown before you book.", icon: UtensilsCrossed },
  { title: "Reviews from real bookings", text: "Only a paid booking can be reviewed.", icon: Star },
];
