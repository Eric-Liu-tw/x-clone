import Image from "next/image";

interface AvatarProps {
  src?: string | null;
  alt: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 64,
};

export function Avatar({ src, alt, size = "md" }: AvatarProps) {
  const dimension = sizeMap[size];

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={dimension}
        height={dimension}
        className="rounded-full object-cover"
      />
    );
  }

  return (
    <div
      className="flex items-center justify-center rounded-full bg-zinc-700 text-zinc-300 font-semibold"
      style={{ width: dimension, height: dimension, fontSize: dimension / 2.5 }}
    >
      {alt.charAt(0).toUpperCase()}
    </div>
  );
}
