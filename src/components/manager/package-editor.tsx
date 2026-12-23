"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import { fetchMyPackage } from "@/lib/manager-packages";
import { PageSpinner } from "@/components/ui/spinner";
import type { CategoryItem } from "@/lib/packages";
import { PackageForm } from "./package-form";

type PackageEditorProps = {
  categories: CategoryItem[];
  hasProfile: boolean; // a package shows the business details, so the business profile must exist first
};

type EditBodyProps = { id: string; categories: CategoryItem[]; onClose: () => void };

// Loads one package and shows the form filled in. Always asks the API again, so the form never starts from old data.
const EditBody = ({ id, categories, onClose }: EditBodyProps) => {
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["my-package", id],
    queryFn: () => fetchMyPackage(id),
    staleTime: 0,
    gcTime: 0,
  });

  if (isPending) {
    return <PageSpinner label="Loading package..." />;
  }
  if (error) {
    // The API says 404 for a package that is not yours, was deleted or never existed
    const notFound = "statusCode" in error && (error.statusCode === 404 || error.statusCode === 400);
    return (
      <div role="alert" className="rounded-card bg-white p-8 text-center">
        <p className="font-bold text-ink">{notFound ? "We could not find this package" : "We could not load this package"}</p>
        <p className="mt-1 text-sm text-ink-soft">
          {notFound ? "It may have been deleted." : error.message}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          {!notFound && (
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    );
  }

  return <PackageForm key={data.id} categories={categories} existing={data} onSaved={onClose} onCancel={onClose} />;
};

// The "add a package" and "edit a package" window. The address decides what is open:
//   ?new=1        add a package
//   ?edit=<id>    edit that package
// So the browser's Back button closes it, and a link can open it directly.
export const PackageEditor = ({ categories, hasProfile }: PackageEditorProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const editId = params.get("edit");
  const isNew = params.get("new") !== null;
  const open = isNew || !!editId;
  const title = editId ? "Edit package" : "Add a package";

  const close = () => router.replace(pathname, { scroll: false });

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content
          // A click outside does not close it, so a long half-filled form is never lost by accident (Escape and the X still close it)
          onInteractOutside={(event) => event.preventDefault()}
          className="fixed inset-0 z-50 flex flex-col bg-cream outline-none sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[92dvh] sm:w-[min(100%-3rem,52rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-panel sm:shadow-lg"
        >
          <header className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
            <div>
              <Dialog.Title className="heading-sans text-2xl">{title}</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-ink-soft">
                {editId
                  ? "Change anything, then save. Publishing is done from the package list."
                  : "Save it as a draft to finish later, or publish it to the public catalog right away."}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close" className="shrink-0 max-md:size-11">
                <X className="size-5" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </header>

          <div className="flex-1 overflow-y-auto px-4 pt-6 sm:px-6">
            {!hasProfile ? (
              <div role="status" className="mb-6 rounded-card bg-white p-8 text-center">
                <p className="font-bold text-ink">Set up your business first</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Customers see your business details on every package, so you need them before adding one.
                </p>
                <Button asChild variant="action" className="mt-5">
                  <Link href="/dashboard/manager/profile?setup=package">Open profile</Link>
                </Button>
              </div>
            ) : editId ? (
              <EditBody id={editId} categories={categories} onClose={close} />
            ) : (
              <PackageForm categories={categories} onSaved={close} onCancel={close} />
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
