import { followHomeAnchor } from "@/lib/navLinks";
import { useChinese } from "@/lib/preferences";
import Image from "next/image";
import Link from "next/link";

export function DjunLogo() {
  const zh = useChinese();
  return (
    <Link
      href="/#top"
      scroll={false}
      onClick={followHomeAnchor}
      aria-label={zh ? "DJUN 首页" : "DJUN home"}
      className="flex min-h-11 w-fit items-center transition-opacity hover:opacity-75"
    >
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/black-hole/djun-logo.svg`}
        alt="DJUN"
        width={116}
        height={41}
        preload
        unoptimized
      />
    </Link>
  );
}
