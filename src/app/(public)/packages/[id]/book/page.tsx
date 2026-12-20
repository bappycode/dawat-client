import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookingForm } from "@/components/bookings/booking-form";
import { Button } from "@/components/ui/button";
import { tomorrowInBangladesh } from "@/lib/booking-dates";
import { loadPackageOr404 } from "@/lib/load-package";
import { dashboardPathFor } from "@/lib/roles";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Book a package | Dawat Co", robots: { index: false } };

type BookPageProps = { params: Promise<{ id: string }> };

// The booking page. A missing package gives the 404. Signed-out visitors go to login and come back here.
// Only customers can book, so managers and admins get a clear message instead of the form.
const BookPage = async ({ params }: BookPageProps) => {
  const { id } = await params;
  const item = await loadPackageOr404(id);

  const session = await getSession();
  if (!session) {
    redirect(`/login?next=${encodeURIComponent(`/packages/${id}/book`)}`);
  }
  const { role, status, phone } = session.user;
  if (status !== "active") {
    redirect("/unauthorized");
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <Link href={`/packages/${id}`} className="text-sm font-semibold text-emerald hover:underline">
        ← Back to the package
      </Link>

      <header className="mt-5 mb-8 max-w-3xl">
        <h1 className="heading-sans text-4xl">
          Book <span className="heading-serif">{item.name}</span>
        </h1>
        <p className="mt-2 text-lg text-ink-soft">Tell us about your event. You see the total before you confirm.</p>
      </header>

      {role === "customer" ? (
        <BookingForm
          packageId={item.id}
          name={item.name}
          image={item.images[0]}
          businessName={item.business.name}
          pricePerPerson={item.pricePerPerson}
          minGuests={item.minGuests}
          earliestDate={tomorrowInBangladesh()}
          phone={phone ?? ""}
        />
      ) : (
        <div role="status" className="max-w-xl rounded-panel border border-line bg-white p-8">
          <p className="font-bold text-ink">Only customers can book a package</p>
          <p className="mt-1 text-sm text-ink-soft">
            You are signed in as {role === "manager" ? "a catering manager" : "an admin"}. Use a customer account to book.
          </p>
          <Button asChild variant="outline" className="mt-5">
            <Link href={role ? dashboardPathFor(role) : "/"}>Go to your dashboard</Link>
          </Button>
        </div>
      )}
    </section>
  );
};

export default BookPage;
