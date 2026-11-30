import Image from "next/image";

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <span className="flex items-center gap-3">
      <Image src={light ? "/emblem-white.png" : "/emblem-maroon.png"} alt="" width={56} height={41} priority />
      <span className="leading-none">
        <span className={`block font-serif text-[1.45rem] font-semibold ${light ? "text-white" : "text-maroon"}`}>Onchwati and Associates</span>
        <span className={`mt-1 block text-[0.72rem] font-medium tracking-[0.3em] ${light ? "text-white/75" : "text-muted"}`}>ADVOCATES</span>
      </span>
    </span>
  );
}
