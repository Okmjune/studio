import Link from 'next/link';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-foreground", className)}>
      <Zap className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold uppercase tracking-tighter">
        VelocityNotes
      </span>
    </Link>
  );
}
