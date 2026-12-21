"use client";

import { type ReactNode, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog } from "radix-ui";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormTextarea } from "@/components/forms/form-textarea";
import { PhotoPicker } from "@/components/forms/photo-picker";
import { Button } from "@/components/ui/button";
import { type AdminCategory, categorySchema, type CategoryValues, createCategory, updateCategory } from "@/lib/admin-categories";
import { showApiError } from "@/lib/form-errors";
import { uploadImage } from "@/lib/upload-image";

type CategoryFormProps = { category?: AdminCategory; onDone: () => void };

// Without `category` it adds a new one, with it it edits that one
const CategoryForm = ({ category, onDone }: CategoryFormProps) => {
  const queryClient = useQueryClient();
  const [image, setImage] = useState(category?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: category?.name ?? "", description: category?.description ?? "", isActive: category?.isActive ?? true },
  });

  const upload = async (file: File) => {
    setUploading(true);
    try {
      setImage(await uploadImage(file));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The photo could not be uploaded");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (values: CategoryValues) => {
    try {
      if (category) {
        await updateCategory(category.id, { ...values, image });
      } else {
        await createCategory({ ...values, image });
      }
      toast.success(category ? "Category saved" : "Category added");
      await queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      onDone();
    } catch (error) {
      showApiError(error, setError, "Could not save the category. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-5">
      <FormField id="category-name" label="Name" error={errors.name?.message} {...register("name")} />
      <FormTextarea id="category-description" label="Description" rows={3} error={errors.description?.message} {...register("description")} />
      <PhotoPicker
        label="Photo"
        name={category?.name ?? "Category"}
        url={image || null}
        busy={uploading}
        onSelect={upload}
        onRemove={() => setImage("")}
      />
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
        <input type="checkbox" className="size-5 accent-emerald" {...register("isActive")} />
        Active (shown on the website)
      </label>
      <div className="flex flex-wrap justify-end gap-3">
        <Dialog.Close asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Dialog.Close>
        <Button type="submit" variant="action" disabled={isSubmitting || uploading}>
          {isSubmitting ? "Saving..." : category ? "Save changes" : "Add category"}
        </Button>
      </div>
    </form>
  );
};

// `trigger` is the button that opens the window ("Add a category" or "Edit")
export const CategoryDialog = ({ category, trigger }: { category?: AdminCategory; trigger: ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-panel bg-white p-6 shadow-lg outline-none sm:p-8">
          <Dialog.Title className="heading-sans text-xl">{category ? "Edit category" : "Add a category"}</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-ink-soft">Customers use categories to filter the packages.</Dialog.Description>
          <CategoryForm category={category} onDone={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
