import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { Button } from '@/components/ui/button';
import { jlptLevel, testSets } from '@/constants/kanji';
import { kanjiWritingData } from '@/constants/kanjiwriting/kanjiwriting';
import QuizClientReading from '@/features/kanji/reading/QuizClientReading';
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

  const levelData = kanjiWritingData[level as keyof typeof kanjiWritingData] || [];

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
                Kanji Writing
              </span>
            </div>
          )}
          description="Study kanji by JLPT level (N5–N1) with meanings, readings, vocabulary, and interactive quizzes to boost your Japanese."
        /> */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">

          <div className="col-span-4 flex flex-col gap-4 md:col-span-3">
            <div className="text-2xl font-semibold capitalize">
              {level}
              {' '}
              - Kanji Writing - Test
              {' '}
              {set}
            </div>
            <QuizClientReading
              // questions={levelData?.[Number(set)]?.questions || []}
              questions={levelData?.[set as keyof typeof levelData]?.questions || []}

            />

          </div>
          <div className="col-span-4 md:col-span-1">
            <div className="flex flex-col gap-4">
              {jlptLevel?.filter(jlptLvl => jlptLvl.level === level)?.map((list, index) => {
                return (
                  <div
                    key={index}
                    className="cursor-pointer rounded-xl border border-border bg-card p-4 transition"
                  >

                    <div className="flex items-center gap-4">
                      <div className="relative inline-block"></div>

                      <div>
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
                    <div className="mt-4 grid grid-cols-1 ">
                      {testSets?.map((testSet, idx) => {
                        return (
                          <div
                            key={idx}
                            className="cursor-pointer  bg-card p-4 transition hover:border-primary hover:shadow-md"
                          >
                            <Link href={`/quiz/kanji/${list.level}/writing/${testSet.id}`}>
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
                                  size="sm"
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
          </div>
        </div>
      </Section>
      <Footer />
    </>
  );
};

export default IndexPage;
