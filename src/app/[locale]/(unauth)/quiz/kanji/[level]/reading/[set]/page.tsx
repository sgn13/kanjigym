import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { testSets } from '@/constants/kanji';
import { kanjiReadingData } from '@/constants/kanjireading/kanjireading';
import QuizClient from '@/features/kanji/reading/QuizClientReading';
import { Section } from '@/features/landing/Section';
import { Footer } from '@/templates/Footer';
import { Navbar } from '@/templates/Navbar';

export async function generateMetadata(props: { params: { locale: string } }) {
  const t = await getTranslations({
    locale: props.params.locale,
    namespace: 'Index',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

type Props = {
  params: {
    locale: string;
    level: string;
    set: string;
  };
  searchParams: {
    questions?: string;
  };
};

const IndexPage = async (props: Props) => {
  unstable_setRequestLocale(props.params.locale);

  const { level, set } = await props.params;

  const levelData = kanjiReadingData[level as keyof typeof kanjiReadingData] || [];

  // const searchParams = useSearchParams();

  // const level = searchParams.get('level') || 'n5';

  const foundLevelObj = [
    {
      id: 1,
      type: 'kanji',
      level: 'n5',
      rate: 'Beginner',
      title: 'Kanji Reading',
      bg_color: 'bg-green-400',
      description: 'Practice kanji reading',
      buttons: [
        {
          id: 1,
          title: 'Kanji reading sets',
          link: '/kanji/reading',
          section: 'reading',

        },
        {
          id: 2,
          title: 'Kanji writing sets',
          link: '/kanji/writing',
          section: 'writing',

        },
      ],
      active: true,
    },
    {
      id: 2,
      type: 'kanji',
      level: 'n4',
      rate: 'Elementary',
      title: 'Kanji Writing',
      bg_color: 'bg-blue-400',
      description: 'Practice kanji writing',
      buttons: [
        {
          id: 1,
          title: 'Kanji reading sets',
          link: '/kanji/reading',
          section: 'reading',

        },
        {
          id: 2,
          title: 'Kanji writing sets',
          link: '/kanji/writing',
          section: 'writing',

        },
      ],
      active: true,
    },
    {
      id: 3,
      type: 'kanji',
      level: 'n3',
      rate: 'Intermediate',
      title: 'Kanji Reading',
      bg_color: 'bg-orange-400',
      description: 'Practice kanji reading',
      buttons: [
        {
          id: 1,
          title: 'Kanji reading sets',
          link: '/kanji/reading',
          section: 'reading',

        },
        {
          id: 2,
          title: 'Kanji writing sets',
          link: '/kanji/writing',
          section: 'writing',

        },
      ],
      active: true,
    },
    {
      id: 4,
      type: 'kanji',
      level: 'n2',
      rate: 'Advanced',
      title: 'Kanji Writing',
      bg_color: 'bg-purple-400',
      description: 'Practice kanji writing',
      buttons: [
        {
          id: 1,
          title: 'Kanji reading sets',
          link: '/kanji/reading',
          section: 'reading',

        },
        {
          id: 2,
          title: 'Kanji writing sets',
          link: '/kanji/writing',
          section: 'writing',

        },
      ],
      active: true,
    },
    {
      id: 5,
      type: 'kanji',
      level: 'n1',
      rate: 'Native',
      title: 'Kanji Reading',
      bg_color: 'bg-red-400',
      description: 'Practice kanji reading',
      buttons: [
        {
          id: 1,
          title: 'Kanji reading sets',
          link: '/kanji/reading',
          section: 'reading',

        },
        {
          id: 2,
          title: 'Kanji writing sets',
          link: '/kanji/writing',
          section: 'writing',

        },
      ],
      active: true,
    },
  ]?.find(list => list.level === level);

  // const questionCount = Number(props.searchParams.questions) || 5;

  return (
    <>
      {/* <DemoBanner /> */}
      <Navbar />
      <Section>
        {/* <CenteredHero
          title={(
            <div className=" flex items-end justify-center gap-4 text-[#131D2E]">
              <Chibi />
              <span>
                {' '}
                Kanji Reading
              </span>
            </div>
          )}
          description="Study kanji by JLPT level (N5–N1) with meanings, readings, vocabulary, and interactive quizzes to boost your Japanese."
        /> */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">

          <div className="col-span-4 flex flex-col gap-4 rounded-xl bg-slate-100 p-4 md:col-span-8">
            <div className="text-2xl font-semibold capitalize">
              {level}
              {' '}
              - Kanji Reading - Test
              {' '}
              {set}
            </div>
            <QuizClient
              // questions={levelData?.[Number(set)]?.questions || []}
              questions={levelData?.[set as keyof typeof levelData]?.questions || []}

            />

          </div>
          <div className="col-span-4 md:col-span-4">
            <div className="flex flex-col gap-4">

              {foundLevelObj && (
                <div>
                  <div className="rounded-xl bg-slate-100 px-4 py-8 ">
                    <div className={`rounded-md ${foundLevelObj.bg_color}  w-max p-2  text-2xl font-bold capitalize text-white`}>
                      {foundLevelObj.level}
                    </div>

                    <div className="mt-2">
                      {foundLevelObj.rate}
                    </div>
                    {/* <div className="mt-6">{props.buttons}</div> */}
                    <div className="mt-4 grid gap-2">

                      {
                        foundLevelObj.buttons.map(buttonList => (
                          <div key={buttonList.id}>
                            <div className="cursor-pointer font-semibold ">{buttonList.title}</div>
                            {testSets?.map((testSet, idx) => {
                              return (
                                <div
                                  key={idx}
                                  className="cursor-pointer transition hover:text-purple-600"
                                >
                                  <Link href={`/quiz/kanji/${foundLevelObj.level}/${buttonList.section}/${testSet.id}`}>
                                    <div className=" justify-between gap-2 underline">
                                      {/* <div className="relative inline-block"></div> */}

                                      <div>
                                        <span className="capitalize">
                                          {testSet.label}
                                        </span>
                                        {' '}
                                      </div>

                                    </div>
                                  </Link>
                                </div>
                              );
                            })}

                          </div>
                        ))
                      }
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-3">

          {
            [
              {
                id: 1,
                type: 'kanji',
                level: 'n5',
                rate: 'Beginner',
                title: 'Kanji Reading',
                bg_color: 'bg-green-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',
                    section: 'reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',
                    section: 'writing',

                  },
                ],
                active: true,
              },
              {
                id: 2,
                type: 'kanji',
                level: 'n4',
                rate: 'Elementary',
                title: 'Kanji Writing',
                bg_color: 'bg-blue-400',
                description: 'Practice kanji writing',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',
                    section: 'reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',
                    section: 'writing',

                  },
                ],
                active: true,
              },
              {
                id: 3,
                type: 'kanji',
                level: 'n3',
                rate: 'Intermediate',
                title: 'Kanji Reading',
                bg_color: 'bg-orange-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',
                    section: 'reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',
                    section: 'writing',

                  },
                ],
                active: true,
              },
              {
                id: 4,
                type: 'kanji',
                level: 'n2',
                rate: 'Advanced',
                title: 'Kanji Writing',
                bg_color: 'bg-purple-400',
                description: 'Practice kanji writing',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',
                    section: 'reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',
                    section: 'writing',

                  },
                ],
                active: true,
              },
              {
                id: 5,
                type: 'kanji',
                level: 'n1',
                rate: 'Native',
                title: 'Kanji Reading',
                bg_color: 'bg-red-400',
                description: 'Practice kanji reading',
                buttons: [
                  {
                    id: 1,
                    title: 'Kanji reading sets',
                    link: '/kanji/reading',
                    section: 'reading',

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',
                    section: 'writing',

                  },
                ],
                active: true,
              },
            ]?.filter(filterList => filterList.level !== level).map((list, index) => {
              return (
                <div key={index}>
                  <div className="rounded-xl bg-slate-100 px-4 py-8 ">
                    <div className={`rounded-md ${list.bg_color} m-auto w-max p-2  text-2xl font-bold capitalize text-white`}>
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
                            <div className="cursor-pointer font-semibold ">{buttonList.title}</div>
                            {testSets?.map((testSet, idx) => {
                              return (
                                <div
                                  key={idx}
                                  className="cursor-pointer text-center transition hover:text-purple-600"
                                >
                                  <Link href={`/quiz/kanji/${list.level}/${buttonList.section}/${testSet.id}`}>
                                    <div className=" justify-between gap-2 underline">
                                      {/* <div className="relative inline-block"></div> */}

                                      <div>
                                        <span className="capitalize">
                                          {testSet.label}
                                        </span>
                                        {' '}
                                      </div>

                                    </div>
                                  </Link>
                                </div>
                              );
                            })}

                          </div>
                        ))
                      }
                    </div>
                  </div>

                </div>
              );
            })
          }
        </div>
      </Section>
      <Footer />
    </>
  );
};

export default IndexPage;
