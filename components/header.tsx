import Link from 'next/link';
import { auth } from '@/auth';
import { TypographyH3 } from '@/components/ui/typography-h3';
import { HeaderNav } from '@/components/header-nav';

export async function Header() {
  const session = await auth();
  const href = session?.user ? '/dashboard' : '/';
  return (
    <header className="container mx-auto flex items-center p-4 border border-white">
      <div className="shrink-0">
        <TypographyH3>
          <Link href={href}>ПК Сборщик</Link>
        </TypographyH3>
      </div>
      <nav className="min-w-0 flex-1">
        <HeaderNav session={session} />
      </nav>
    </header>
  );
}
