'use client';

import Link from 'next/link';

const QUESTION_COUNTS = [5, 10, 15, 20, 25] as const;

type Props = {
  level: string;
  currentCount: number;
};

const QuestionCountSelector = ({
  level,
  currentCount,
}: Props) => {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {QUESTION_COUNTS.map(count => (
        <Link
          key={count}
          href={`/quiz/kanji/${level}?questions=${count}`}
          className={`rounded-xl border px-6 py-3 ${
            currentCount === count
              ? 'bg-purple-500 text-primary-foreground'
              : 'bg-background'
          }`}
        >
          {count}
        </Link>
      ))}
    </div>
  );
};

export default QuestionCountSelector;
