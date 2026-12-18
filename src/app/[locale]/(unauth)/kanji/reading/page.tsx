'use client';
import Link from 'next/link';

import { testSets } from '@/constants/kanji';
import { Section } from '@/features/landing/Section';
import { Footer } from '@/templates/Footer';
import { Navbar } from '@/templates/Navbar';

const IndexPage = () => {
  // const searchParams = useSearchParams();

  // const level = searchParams.get('level') || 'n5';

  // const foundLevelObj = [
  //   {
  //     id: 1,
  //     type: 'kanji',
  //     level: 'n5',
  //     rate: 'Beginner',
  //     title: 'Kanji Reading',
  //     bg_color: 'bg-green-400',
  //     description: 'Practice kanji reading',
  //     buttons: [
  //       {
  //         id: 1,
  //         title: 'Kanji reading sets',
  //         link: '/kanji/reading',

  //       },
  //       {
  //         id: 2,
  //         title: 'Kanji writing sets',
  //         link: '/kanji/writing',

  //       },
  //     ],
  //     active: true,
  //   },
  //   {
  //     id: 2,
  //     type: 'kanji',
  //     level: 'n4',
  //     rate: 'Elementary',
  //     title: 'Kanji Writing',
  //     bg_color: 'bg-blue-400',
  //     description: 'Practice kanji writing',
  //     buttons: [
  //       {
  //         id: 1,
  //         title: 'Kanji reading sets',
  //         link: '/kanji/reading',

  //       },
  //       {
  //         id: 2,
  //         title: 'Kanji writing sets',
  //         link: '/kanji/writing',

  //       },
  //     ],
  //     active: true,
  //   },
  //   {
  //     id: 3,
  //     type: 'kanji',
  //     level: 'n3',
  //     rate: 'Intermediate',
  //     title: 'Kanji Reading',
  //     bg_color: 'bg-orange-400',
  //     description: 'Practice kanji reading',
  //     buttons: [
  //       {
  //         id: 1,
  //         title: 'Kanji reading sets',
  //         link: '/kanji/reading',

  //       },
  //       {
  //         id: 2,
  //         title: 'Kanji writing sets',
  //         link: '/kanji/writing',

  //       },
  //     ],
  //     active: true,
  //   },
  //   {
  //     id: 4,
  //     type: 'kanji',
  //     level: 'n2',
  //     rate: 'Advanced',
  //     title: 'Kanji Writing',
  //     bg_color: 'bg-purple-400',
  //     description: 'Practice kanji writing',
  //     buttons: [
  //       {
  //         id: 1,
  //         title: 'Kanji reading sets',
  //         link: '/kanji/reading',

  //       },
  //       {
  //         id: 2,
  //         title: 'Kanji writing sets',
  //         link: '/kanji/writing',

  //       },
  //     ],
  //     active: true,
  //   },
  //   {
  //     id: 5,
  //     type: 'kanji',
  //     level: 'n1',
  //     rate: 'Native',
  //     title: 'Kanji Reading',
  //     bg_color: 'bg-red-400',
  //     description: 'Practice kanji reading',
  //     buttons: [
  //       {
  //         id: 1,
  //         title: 'Kanji reading sets',
  //         link: '/kanji/reading',

  //       },
  //       {
  //         id: 2,
  //         title: 'Kanji writing sets',
  //         link: '/kanji/writing',

  //       },
  //     ],
  //     active: true,
  //   },
  // ]?.find(list => list.level === level);

  return (
    <>
      <Navbar />
      <Section>
        {/* <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">

          {foundLevelObj && (
            <div className="lg:col-span-4">
              {' '}
              <div className="rounded-xl bg-slate-100 px-4 py-8 ">
                <div className={`rounded-md ${foundLevelObj.bg_color} m-auto w-max p-2 text-center  text-2xl font-bold capitalize text-white`}>
                  {foundLevelObj.level}
                </div>

                <div className="mt-2 text-center">
                  {foundLevelObj.rate}
                </div>
                <div className="mt-4 grid gap-2 text-center">

                  {
                    foundLevelObj.buttons.map(buttonList => (
                      <div key={buttonList.id}>
                        <Link key={foundLevelObj.id} href={`${buttonList.link}/?level=${foundLevelObj.level}`}>
                          <div className="cursor-pointer underline hover:text-purple-600">{buttonList.title}</div>
                        </Link>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:col-span-8">
            <div className="sm:col-span-6">
              N5 Kanji Reading Sets
            </div>

            {testSets?.map((testSet, idx) => {
              return (
                <div
                  key={idx}
                  className="cursor-pointer rounded-xl border border-border bg-card p-4 transition hover:border-primary hover:shadow-md sm:col-span-2"
                >
                  <Link href={`/quiz/kanji/${level}/reading/${testSet.id}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="capitalize">
                          {testSet.label}
                        </span>
                        {' '}
                      </div>
                      <Button
                      // onClick={() => {
                      //   // setSelectedAnswer(null);
                      //   // setCurrentIndex(i => i + 1);
                      // }}
                        className="w-auto p-2 focus-visible:ring-offset-0"
                        variant="default"
                        size="icon"
                        aria-label="lang-switcher"
                      >
                        Take Test
                      </Button>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div> */}

        <div className="mb-8 text-2xl font-semibold">
          Kanji reading sets
        </div>
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-3">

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

                  },
                  {
                    id: 2,
                    title: 'Kanji writing sets',
                    link: '/kanji/writing',

                  },
                ],
                active: true,
              },
            ].map((list, index) => {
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
                                  <Link href={`/quiz/kanji/${list.level}/reading/${testSet.id}`}>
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
        {/* <div className="mt-4 flex flex-col gap-4">
          {jlptLevel?.map((list, index) => {
            return (
              <div
                key={index}
                className="cursor-pointer rounded-xl border border-border bg-card p-4 transition"
              >

                <div className="flex items-center ">
                  <div className="relative inline-block"></div>

                  <div className="font-semibold">
                    JLPT
                    {' '}
                    <span className="capitalize ">
                      {list.level}
                    </span>
                    {' '}
                    (
                    {list.rate}
                    )
                  </div>

                  {' '}

                </div>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {testSets?.map((testSet, idx) => {
                    return (
                      <div
                        key={idx}
                        className="cursor-pointer rounded-xl border border-border bg-card p-4 transition hover:border-primary hover:shadow-md"
                      >
                        <Link href={`/quiz/kanji/${list.level}/reading/${testSet.id}`}>
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="capitalize">
                                {testSet.label}
                              </span>
                              {' '}
                            </div>
                            <Button
                              // onClick={() => {
                              //   // setSelectedAnswer(null);
                              //   // setCurrentIndex(i => i + 1);
                              // }}
                              className="w-auto p-2 focus-visible:ring-offset-0"
                              variant="default"
                              size="icon"
                              aria-label="lang-switcher"
                            >
                              Take Test
                            </Button>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

        </div> */}
      </Section>
      <Footer />

    </>

  );
};

export default IndexPage;
