import Link from 'next/link';

import { Section } from '@/features/landing/Section';

export const FinalAction = () => {
  return (

    <Section className="pb-32 pt-16 text-center">
      <div className="pb-4  text-2xl font-semibold tracking-tight ">
        Ready to Improve Your Japanese?
        {' '}
      </div>

      <div>

        Start practicing today and take one step closer to your JLPT goal.
      </div>
      <Link
        href="/kanji/sets"
        className="text-sm text-primary hover:underline"
      >
        <div className="m-auto mt-4 w-max rounded-full bg-pink-100 px-4  py-2">
          Start Learning for Free
        </div>
      </Link>
    </Section>

  );
};
