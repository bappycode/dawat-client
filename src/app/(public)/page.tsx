import { ApiStatus } from "@/components/api-status";

// Temporary placeholder. The real home page is built in Spec 09.
const HomePage = () => {
  return (
    <section className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="heading-sans text-5xl">
        Dawat <span className="heading-serif text-6xl">Co</span>
      </h1>
      <p className="text-muted-foreground">Home coming in Spec 09.</p>
      <ApiStatus />
    </section>
  );
};

export default HomePage;
