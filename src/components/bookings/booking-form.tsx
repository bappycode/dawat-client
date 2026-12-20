"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormSelect } from "@/components/forms/form-select";
import { FormTextarea } from "@/components/forms/form-textarea";
import { ProfileSection } from "@/components/profile/profile-section";
import { Button } from "@/components/ui/button";
import { type BookingFormValues, createBookingSchema } from "@/lib/booking-schemas";
import { createBooking, eventTypes, type EventType } from "@/lib/bookings";
import { showApiError } from "@/lib/form-errors";
import { PriceSummary } from "./price-summary";

type BookingFormProps = {
  packageId: string;
  name: string;
  image?: string;
  businessName: string;
  pricePerPerson: number;
  minGuests: number;
  earliestDate: string; // tomorrow, worked out on the server
  phone: string; // the phone from the customer's profile, may be empty
};

// The booking form with a live price summary beside it.
// The total shown is a preview. The API works out the real one from the price in the database.
export const BookingForm = ({
  packageId,
  name,
  image,
  businessName,
  pricePerPerson,
  minGuests,
  earliestDate,
  phone,
}: BookingFormProps) => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(createBookingSchema(minGuests, earliestDate)),
    defaultValues: { address: "", city: "", guestCount: minGuests, contactPhone: phone, specialRequirements: "" },
  });

  const guestCount = useWatch({ control, name: "guestCount" });

  const submit = async (values: BookingFormValues) => {
    try {
      const booking = await createBooking({
        packageId,
        eventType: values.eventType as EventType,
        eventDate: values.eventDate,
        location: { address: values.address, city: values.city },
        guestCount: values.guestCount,
        contactPhone: values.contactPhone,
        specialRequirements: values.specialRequirements || undefined,
      });

      toast.success("Booking sent. The caterer will confirm it soon.");
      router.push(`/dashboard/customer/bookings/${booking.id}`);
    } catch (error) {
      // The API's field names for the place are "location.address" and "location.city"
      showApiError(error, (field, problem) => setError(field.replace("location.", "") as keyof BookingFormValues, problem), "Could not send your booking. Please try again.");
    }
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form id="booking-form" noValidate onSubmit={handleSubmit(submit)} className="space-y-7">
        <ProfileSection id="event" title="The event" description="What are we catering, and when?">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormSelect id="eventType" label="Event type" error={errors.eventType?.message} {...register("eventType")}>
              <option value="">Choose the event type</option>
              {eventTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </FormSelect>
            <FormField
              id="eventDate"
              label="Event date"
              type="date"
              min={earliestDate}
              error={errors.eventDate?.message}
              {...register("eventDate")}
            />
          </div>
        </ProfileSection>

        <ProfileSection id="place" title="The place" description="Where should the food be delivered and served?">
          <div className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <FormField
              id="address"
              label="Street address"
              placeholder="House, road, area"
              autoComplete="street-address"
              error={errors.address?.message}
              {...register("address")}
            />
            <FormField id="city" label="City" placeholder="Dhaka" error={errors.city?.message} {...register("city")} />
          </div>
        </ProfileSection>

        <ProfileSection id="guests" title="Guests and contact" description={`This package needs at least ${minGuests} guests.`}>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                id="guestCount"
                label="Number of guests"
                type="number"
                inputMode="numeric"
                min={minGuests}
                error={errors.guestCount?.message}
                {...register("guestCount", { valueAsNumber: true })}
              />
              <FormField
                id="contactPhone"
                label="Contact phone"
                type="tel"
                autoComplete="tel"
                placeholder="01712345678"
                hint="The caterer calls this number about your event."
                error={errors.contactPhone?.message}
                {...register("contactPhone")}
              />
            </div>
            <FormTextarea
              id="specialRequirements"
              label="Special requirements (optional)"
              hint="Allergies, dietary needs, timing, anything the caterer should know."
              error={errors.specialRequirements?.message}
              {...register("specialRequirements")}
            />
          </div>
        </ProfileSection>
      </form>

      {/* The button sits in the summary card but belongs to the form above (form="booking-form") */}
      <aside className="rounded-panel border border-line bg-white p-6 lg:sticky lg:top-28">
        <h2 className="heading-sans mb-5 text-xl">Your booking</h2>
        <PriceSummary name={name} image={image} businessName={businessName} pricePerPerson={pricePerPerson} guestCount={guestCount} />
        <Button type="submit" form="booking-form" variant="action" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Confirm booking"}
        </Button>
      </aside>
    </div>
  );
};
