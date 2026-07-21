import Image from "next/image";

export default function BackgroundGlow() {
  return (
    <Image
      src="/images/bgs.png"
      alt="Background"
      width={1920}
      height={900}
      priority
      className="w-full h-auto block"
    />
  );
}