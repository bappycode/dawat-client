"use client";

import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormSelect } from "@/components/forms/form-select";
import { FormTextarea } from "@/components/forms/form-textarea";
import { ProfileSection } from "@/components/profile/profile-section";
import { Button } from "@/components/ui/button";
import { authFetch } from "@/lib/auth-fetch";
import { showApiError } from "@/lib/form-errors";
import type { ManagerPackage } from "@/lib/manager-packages";
import type { CategoryItem } from "@/lib/packages";
import { packageFormSchema, type PackageFormValues } from "@/lib/package-schemas";
import { MenuItemsField } from "./menu-items-field";
import { PackageImagesField } from "./package-images-field";

type PackageFormProps = {
  categories: CategoryItem[];
  existing?: ManagerPackage; // given when editing, missing when adding a new package
  onSaved: () => void; // called after a successful save (the modal closes)
  onCancel: () => void;
};

const emptyValues = {
  name: "",
  shortDescription: "",
  description: "",
  categoryId: "",
  images: [],
  pricePerPerson: undefined,
  minGuests: undefined,
  menuItems: [{ name: "", description: "", category: "main_course", image: undefined }],
  additionalInfo: "",
} satisfies Partial<PackageFormValues>;

// What the API wants: an empty optional box is sent as "not given" instead of an empty text
const toRequestBody = (values: PackageFormValues) => ({
  ...values,
  additionalInfo: values.additionalInfo || undefined,
  menuItems: values.menuItems.map((item) => ({
    ...item,
    description: item.description || undefined,
    image: item.image || undefined,
  })),
});

// One form for both creating and editing a package.
// New: two buttons, "Save as draft" and "Publish". Edit: "Save changes" (the status is changed from the list).
export const PackageForm = ({ categories, existing, onSaved, onCancel }: PackageFormProps) => {
  // The old category may have been switched off by an admin since this package was saved
  const categoryGone = !!existing && !categories.some((category) => category.id === existing.categoryId);
  const queryClient = useQueryClient();
  const router = useRouter();

  const form = useForm<PackageFormValues>({
    resolver: zodResolver(packageFormSchema),
    defaultValues: existing
      ? {
          name: existing.name,
          shortDescription: existing.shortDescription,
          description: existing.description,
          categoryId: existing.categoryId,
          images: existing.images,
          pricePerPerson: existing.pricePerPerson,
          minGuests: existing.minGuests,
          menuItems: existing.menuItems.map((item) => ({ ...item, description: item.description ?? "" })),
          additionalInfo: existing.additionalInfo ?? "",
        }
      : emptyValues,
  });
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = form;

  const images = useWatch({ control, name: "images" });

  const save = async (values: PackageFormValues, status: "published" | "unpublished" | null) => {
    try {
      if (existing) {
        await authFetch(`/packages/${existing.id}`, { method: "PATCH", body: JSON.stringify(toRequestBody(values)) });
      } else {
        await authFetch("/packages", { method: "POST", body: JSON.stringify({ ...toRequestBody(values), status }) });
      }
    } catch (error) {
      showApiError(error, setError, "Could not save the package. Please try again.");
      return;
    }

    toast.success(existing ? "Package saved" : status === "published" ? "Package published" : "Package saved as a draft");
    await queryClient.invalidateQueries({ queryKey: ["my-packages"] }); // the list must not show old data
    await queryClient.invalidateQueries({ queryKey: ["admin-packages"] });
    onSaved();
    router.refresh(); // the admin's details page is rendered on the server
  };

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={(event) => event.preventDefault()} className="space-y-7">
        <ProfileSection id="basics" title="Basics" description="The name and story customers see first.">
          <div className="space-y-5">
            <FormField
              id="name"
              label="Package name"
              placeholder="e.g. Royal Wedding Feast"
              error={errors.name?.message}
              {...register("name")}
            />
            <FormTextarea
              id="shortDescription"
              label="Short description"
              className="min-h-20"
              hint="One or two sentences shown on the package card (10 to 200 characters)."
              error={errors.shortDescription?.message}
              {...register("shortDescription")}
            />
            <FormTextarea
              id="description"
              label="Full description"
              className="min-h-40"
              hint="Everything customers should know: what is served, how it is presented, who it is for."
              error={errors.description?.message}
              {...register("description")}
            />
            <FormSelect
              id="categoryId"
              label="Category"
              hint={categoryGone ? "This package's category is no longer available. You can keep it or choose another." : undefined}
              error={errors.categoryId?.message}
              {...register("categoryId")}
            >
              <option value="">Choose a category</option>
              {categoryGone && <option value={existing.categoryId}>Current category (no longer available)</option>}
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </FormSelect>
          </div>
        </ProfileSection>

        <ProfileSection id="pricing" title="Price and size" description="You set a price per person. The total is worked out for each booking.">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="pricePerPerson"
              label="Price per person (৳)"
              type="number"
              inputMode="numeric"
              min={1}
              placeholder="1200"
              error={errors.pricePerPerson?.message}
              {...register("pricePerPerson", { valueAsNumber: true })}
            />
            <FormField
              id="minGuests"
              label="Minimum guests"
              type="number"
              inputMode="numeric"
              min={1}
              placeholder="20"
              error={errors.minGuests?.message}
              {...register("minGuests", { valueAsNumber: true })}
            />
          </div>
        </ProfileSection>

        <ProfileSection id="photos" title="Photos" description="Add up to 6. The first photo is the cover on the package card.">
          <PackageImagesField
            images={images}
            onChange={(next) => setValue("images", next, { shouldDirty: true, shouldValidate: true })}
            error={
              errors.images?.message ??
              (Array.isArray(errors.images) ? errors.images.find(Boolean)?.message : undefined)
            }
          />
        </ProfileSection>

        <ProfileSection id="menu" title="Menu" description="List the dishes included in this package. Add at least one.">
          <MenuItemsField />
        </ProfileSection>

        <ProfileSection id="more" title="More information" description="Anything else customers should know, like delivery area or notice time.">
          <FormTextarea
            id="additionalInfo"
            label="Additional information (optional)"
            error={errors.additionalInfo?.message}
            {...register("additionalInfo")}
          />
        </ProfileSection>

        {/* Stays at the bottom of the modal while the form scrolls, so the buttons are always in reach */}
        <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t border-line bg-cream/95 px-4 py-4 backdrop-blur-sm sm:-mx-6 sm:px-6">
          <Button type="button" variant="ghost" disabled={isSubmitting} onClick={onCancel}>
            Cancel
          </Button>
          {existing ? (
            <Button type="button" variant="action" disabled={isSubmitting} onClick={handleSubmit((values) => save(values, null))}>
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          ) : (
            <>
              <Button type="button" variant="outline" disabled={isSubmitting} onClick={handleSubmit((values) => save(values, "unpublished"))}>
                Save as draft
              </Button>
              <Button type="button" variant="action" disabled={isSubmitting} onClick={handleSubmit((values) => save(values, "published"))}>
                {isSubmitting ? "Saving..." : "Publish"}
              </Button>
            </>
          )}
        </div>
      </form>
    </FormProvider>
  );
};
