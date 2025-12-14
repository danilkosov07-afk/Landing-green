import Image from "next/image";

type CardProps = {
  title: string;
  description: string;
  image?: string;
  compact?: boolean;
};

export function Card({ title, description, image, compact }: CardProps) {
  return (
    <div
      className={`card-surface h-full ${compact ? "p-4" : ""} backdrop-blur`}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="h2 text-[var(--foreground)]">{title}</h3>
        {image ? (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#111]">
            <Image src={image} alt={title} width={48} height={48} />
          </div>
        ) : null}
      </div>
      <p className="p1 text-[var(--muted)]">{description}</p>
    </div>
  );
}
