import Link from 'next/link';

import { CenteredHero } from '@/features/landing/CenteredHero';
import { Section } from '@/features/landing/Section';

import { Chibi } from './Chibi';

export const Hero = () => {
  const examDate1 = new Date('2027-07-04');
  const examDate2 = new Date('2027-12-05');
  const today = new Date();

  const daysLeft1 = Math.ceil(
    (examDate1.getTime()
      - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime())
    / (1000 * 60 * 60 * 24),
  );

  const daysLeft2 = Math.ceil(
    (examDate2.getTime()
      - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime())
    / (1000 * 60 * 60 * 24),
  );

  return (
    <Section className="py-16">
      <CenteredHero
        title={(
          <div className=" mt-8 flex items-end justify-center gap-4 text-[#131D2E]">
            <span>
              Your
              {' '}
              <span
                className="text-[#CA16D7]"
              >
                JLPT
              </span>
              {' '}
              Preparation Starts Here

            </span>
          </div>
        )}
        description="Practice kanji, vocabulary, and reading for JLPT N5–N1. Get exam-ready with interactive quizzes and focused practice."
      />

      <div className="relative m-auto mb-4 mt-8 w-max rounded-xl bg-muted bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-4 text-center ">
        <div className="absolute left-[-64px] top-0">

          <Chibi />
        </div>

        <div className="  text-primary-foreground">
          <b>{daysLeft1 - 1}</b>
          {' '}
          days left for JLPT
          {' '}
          <span className="rounded-xl bg-indigo-100 p-1 text-sm text-gray-700">
            4
            <sup>th</sup>
            {' '}
            Jul, 2027
          </span>
        </div>

        {/* <div className="mt-6">{props.buttons}</div> */}
      </div>

      <div className="m-auto w-max rounded-xl bg-muted bg-gradient-to-br  p-2 text-center">
        <div className="text-sm ">
          <b>
            {' '}
            {daysLeft2 - 1}
          </b>
          {' '}
          days left for JLPT  05
          <sup>th</sup>
          {' '}
          Dec, 2027
        </div>

        {/* <div className="mt-6">{props.buttons}</div> */}
      </div>

      <div className="mt-16 gap-8 rounded-xl border px-8 py-16 text-left">
        <div className="text-center text-3xl font-medium">
          Set Practice for Exam
        </div>

        <div className="mt-2 text-center text-lg ">
          Practicing sets makes a good amount of gym
        </div>
        <div className="mx-auto mt-8">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: 1,
                type: 'kanji',
                level: 'N5',
                rate: 'Beginner',
                title: 'Kanji Reading',
                bg_color: 'bg-green-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },
              {
                id: 2,
                type: 'kanji',
                level: 'N4',
                rate: 'Elementary',
                title: 'Kanji Writing',
                bg_color: 'bg-blue-400',
                description: 'Practice kanji writing',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },
              {
                id: 3,
                type: 'kanji',
                level: 'N3',
                rate: 'Intermediate',
                title: 'Kanji Reading',
                bg_color: 'bg-orange-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },
              {
                id: 4,
                type: 'kanji',
                level: 'N2',
                rate: 'Advanced',
                title: 'Kanji Writing',
                bg_color: 'bg-purple-400',
                description: 'Practice kanji writing',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },
              {
                id: 5,
                type: 'kanji',
                level: 'N1',
                rate: 'Native',
                title: 'Kanji Reading',
                bg_color: 'bg-red-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },

              // {
              //   id: 10,
              //   type: 'quiz',
              //   title: 'Gym (Random)',
              //   description: 'Practice kanji at your JLPT level',
              //   active: true,
              // },

            ]?.map((list, index) => {
              //   link: '/quiz',

              return (
                <div key={index}>
                  <div className="rounded-xl bg-slate-100 px-4 py-8 ">
                    <div className={`rounded-md ${list.bg_color} m-auto w-max p-2  text-2xl font-bold text-white`}>
                      {list.level}
                    </div>

                    <div className="mt-2">
                      {list.rate}
                    </div>
                    {/* <div className="mt-6">{props.buttons}</div> */}
                    <div className="mt-4 grid gap-2">

                      {
                        list.buttons.map(buttonList => (
                          <div key={buttonList.id}>
                            <Link key={list.id} href={`${buttonList.link}`}>
                              <div className="cursor-pointer underline hover:text-purple-600">{buttonList.title}</div>
                            </Link>
                          </div>
                        ))
                      }
                    </div>
                  </div>

                  {/* <Card
                      title={`${list.title}`}
                      description={`${list.description}`}

                    >
                      <div className="mx-auto mt-4 flex flex-col  ">
                        <div className="grid grid-cols-3 gap-4 text-left md:grid-cols-4 lg:grid-cols-5">
                          <div className="rounded-md bg-yellow-100 p-2">N5</div>
                          <div className="rounded-md bg-red-100 p-2">N4</div>
                          <div className="rounded-md bg-green-100 p-2">N3</div>
                          <div className="rounded-md bg-blue-100 p-2">N2</div>
                          <div className="rounded-md bg-purple-100 p-2">N1</div>
                        </div>
                      </div>

                    </Card> */}

                </div>

              );
            })}

          </div>
        </div>

      </div>

    </Section>
  );
};
