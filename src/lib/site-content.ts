import { Bell, HandCoins, LayoutDashboard, ReceiptText, ShieldCheck, Star, UtensilsCrossed, Workflow } from "lucide-react";

// Text shown on more than one public page (home and about)
export const bookingSteps = [
  { title: "Choose a package", text: "Compare menus and prices per person, and read what other customers said." },
  { title: "Send your request", text: "Tell the caterer the date, place and number of guests. You see the total before you send it." },
  { title: "Confirm your booking", text: "The caterer accepts or rejects, and you follow the progress from your dashboard." },
  { title: "Enjoy, then pay", text: "Pay by card after the event, then leave a review." },
];

export const reasons = [
  { title: "Full menus", text: "You see every dish before you book.", icon: UtensilsCrossed },
  { title: "Live progress", text: "Follow your event from confirmed to preparation to completed.", icon: Workflow },
  { title: "Instant updates", text: "A bell tells you when the caterer replies or something changes.", icon: Bell },
  { title: "One dashboard", text: "Bookings, payments and reviews, all in one place.", icon: LayoutDashboard },
];

// The strip under the home page hero
export const trustPoints = [
  { title: "Fixed price per person", text: "The total is shown before you book.", icon: ReceiptText },
  { title: "Pay after the event", text: "No advance payment is taken.", icon: HandCoins },
  { title: "Secure card payments", text: "Handled by Stripe. We never see your card.", icon: ShieldCheck },
  { title: "Reviews from real bookings", text: "Only a paid booking can be reviewed.", icon: Star },
];
