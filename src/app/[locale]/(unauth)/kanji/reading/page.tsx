import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { jlptLevel, testSets } from '@/constants/kanji';
import { Section } from '@/features/landing/Section';
import { Footer } from '@/templates/Footer';
import { Navbar } from '@/templates/Navbar';

const IndexPage = () => {
  return (
    <>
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
        <div className="text-2xl font-semibold">
          Kanji reading sets
        </div>

        <div className="mt-4 flex flex-col gap-4">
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
                            {/* <div className="relative inline-block"></div> */}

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

        </div>
      </Section>
      <Footer />

    </>

  );
};

export default IndexPage;
