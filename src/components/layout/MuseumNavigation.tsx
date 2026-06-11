import Link from "next/link";
import MagneticHover from "@/components/animation/MagneticHover";

export default function MuseumNavigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-6 mix-blend-difference text-white">
      <Link href="/" className="text-sm font-mono tracking-widest uppercase">
        <MagneticHover strength={0.2}>Scroll Museum</MagneticHover>
      </Link>
      <div className="flex gap-8 text-sm">
        <Link href="/gallery" className="hover:text-gold transition-colors">
          <MagneticHover strength={0.4}>Gallery</MagneticHover>
        </Link>
        <Link href="/collections" className="hover:text-gold transition-colors">
          <MagneticHover strength={0.4}>Collections</MagneticHover>
        </Link>
      </div>
    </nav>
  );
}
