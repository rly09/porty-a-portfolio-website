import { HomeShowcase } from "@/components/HomeShowcase";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-6 md:min-h-[calc(100dvh-65px)] md:justify-center">
      <HomeShowcase />
    </main>
  );
}
