"use client";

import { useState } from "react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormSelect } from "@/components/forms/form-select";
import { FormTextarea } from "@/components/forms/form-textarea";
import { PhotoPicker } from "@/components/forms/photo-picker";
import { Button } from "@/components/ui/button";
import { menuCategories } from "@/lib/packages";
import type { PackageFormValues } from "@/lib/package-schemas";
import { uploadImage } from "@/lib/upload-image";

const emptyMenuItem = { name: "", description: "", category: "main_course", image: undefined } as const;

// The optional photo of one dish. It uploads as soon as it is chosen and is saved with the package.
const MenuItemPhoto = ({ index }: { index: number }) => {
  const { control, setValue } = useFormContext<PackageFormValues>();
  const image = useWatch({ control, name: `menuItems.${index}.image` });
  const name = useWatch({ control, name: `menuItems.${index}.name` });
  const [busy, setBusy] = useState(false);

  const handleSelect = async (file: File) => {
    setBusy(true);
    try {
      setValue(`menuItems.${index}.image`, await uploadImage(file), { shouldDirty: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The photo could not be uploaded");
    } finally {
      setBusy(false);
    }
  };

  return (
    <PhotoPicker
      label="Photo (optional)"
      name={name || "Dish"}
      url={image}
      busy={busy}
      onSelect={handleSelect}
      onRemove={() => setValue(`menuItems.${index}.image`, undefined, { shouldDirty: true })}
    />
  );
};

// The list of dishes in a package: add, remove and move up or down
export const MenuItemsField = () => {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<PackageFormValues>();
  const { fields, append, remove, move } = useFieldArray({ control, name: "menuItems" });

  const listError = errors.menuItems?.root?.message ?? errors.menuItems?.message;

  return (
    <div className="space-y-4">
      <ol className="space-y-4">
        {fields.map((field, index) => {
          const itemErrors = errors.menuItems?.[index];

          return (
            <li key={field.id} className="space-y-4 rounded-card border border-line bg-cream p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-ink">Dish {index + 1}</p>
                <div className="flex flex-wrap gap-1">
                  <Button type="button" variant="outline" size="sm" className="max-md:h-11" disabled={index === 0} onClick={() => move(index, index - 1)}>
                    Move up
                  </Button>
                  <Button type="button" variant="outline" size="sm" className="max-md:h-11" disabled={index === fields.length - 1} onClick={() => move(index, index + 1)}>
                    Move down
                  </Button>
                  <Button type="button" variant="ghost" size="sm" className="text-danger hover:text-danger max-md:h-11" disabled={fields.length === 1} onClick={() => remove(index)}>
                    Remove
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id={`menuItems-${index}-name`}
                  label="Dish name"
                  placeholder="e.g. Chicken biryani"
                  error={itemErrors?.name?.message}
                  {...register(`menuItems.${index}.name`)}
                />
                <FormSelect
                  id={`menuItems-${index}-category`}
                  label="Kind of dish"
                  error={itemErrors?.category?.message}
                  {...register(`menuItems.${index}.category`)}
                >
                  {menuCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </FormSelect>
              </div>
              <FormTextarea
                id={`menuItems-${index}-description`}
                label="Description (optional)"
                className="min-h-20"
                error={itemErrors?.description?.message}
                {...register(`menuItems.${index}.description`)}
              />
              <MenuItemPhoto index={index} />
              {itemErrors?.image?.message && (
                <p role="alert" className="text-sm text-danger">
                  {itemErrors.image.message}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {listError && (
        <p role="alert" className="text-sm text-danger">
          {listError}
        </p>
      )}
      <Button type="button" variant="outline" onClick={() => append({ ...emptyMenuItem })}>
        Add a dish
      </Button>
    </div>
  );
};
