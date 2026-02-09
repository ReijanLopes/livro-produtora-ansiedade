import Link from "next/link";
import { Button } from "./ui/button";

interface AnimatedButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function ButtonAnimated({
  href,
  children,
  className,
}: AnimatedButtonProps) {
  return (
    <Link
      href={href}
    >
      <Button size="lg" className={`w-full text-lg h-14 rounded-xl animate-sway transition ${className}`}>
        {children}
      </Button>
    </Link>
  );
}
