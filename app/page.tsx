import Cards from "@/components/cards";

export default function Home() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-[#d7d5d5] to-[#ffffff]">
      <div
        className="
    fixed top-4 left-1/2 -translate-x-1/2
    w-[90%] h-12 rounded-2xl

    bg-white/5
    backdrop-blur-2xl
    border border-white/15

    shadow-lg
    ring-1 ring-white/10
  "
      ></div>
      <Cards />
    </div>
  );
}
