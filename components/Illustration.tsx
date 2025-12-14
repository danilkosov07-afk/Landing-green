import Image from "next/image";

type IllustrationProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function Illustration({ src, alt, className, priority }: IllustrationProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111] via-[#0a0a0a] to-[#070707] shadow-2xl ${className ?? ""}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(127,255,0,0.12),transparent_30%)]" />
      <Image
        src={src}
        alt={alt}
        width={640}
        height={480}
        priority={priority}
        className="relative h-full w-full object-contain"
      />
    </div>
  );
}
