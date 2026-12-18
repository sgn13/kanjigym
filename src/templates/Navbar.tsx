'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { CenteredMenu } from '@/features/landing/CenteredMenu';
import { Section } from '@/features/landing/Section';

// import { createClient } from '@/libs/supabase/client';
import { Logo } from './Logo';

// const supabase = createClient();

export const Navbar = () => {
  const t = useTranslations('Navbar');
  const pathname = usePathname();

  return (
    <Section className="sticky top-0 z-50 bg-white px-3 py-6">
      <CenteredMenu
        logo={<Logo />}
        rightMenu={(
          <>
            {/* PRO: Dark mode toggle button */}
            <li data-fade>
              <LocaleSwitcher />
            </li>
            <li className="ml-1 mr-2.5" data-fade>
              <Link href="/sign-in">{t('sign_in')}</Link>
            </li>
            <li>
              <Link className={buttonVariants()} href="/sign-up">
                {t('sign_up')}
              </Link>
            </li>
          </>
        )}
      >
        <li>
          <Link
            href="/"
            className={`${pathname === '/' ? `font-bold text-[#ca15d7]` : ''}`}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/about"
            className={`${pathname === '/about' ? `font-bold text-[#ca15d7]` : ''}`}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/kanji"
            className={`${pathname === '/kanji' ? `font-bold text-[#ca15d7]` : ''}`}
          >
            Kanji
          </Link>
        </li>
        <li>
          <Link
            href="/quiz"
            className={`${pathname === '/quiz' ? `font-bold text-[#ca15d7]` : ''}`}
          >
            Gym
          </Link>
        </li>

      </CenteredMenu>
    </Section>
  );
};
