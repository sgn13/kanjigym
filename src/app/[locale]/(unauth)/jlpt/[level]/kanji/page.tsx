import * as Tabs from '@radix-ui/react-tabs';
import Link from 'next/link';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { jlptLevel, kanjiData } from '@/constants/kanji';
import { FeatureCard } from '@/features/landing/FeatureCard';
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

const IndexPage = async (props: { params: { locale: string; level: string } }) => {
  unstable_setRequestLocale(props.params.locale);

  const { level } = await props.params;
  const levelData = kanjiData[level as keyof typeof kanjiData] || [];

  return (
    <>
      {/* <DemoBanner /> */}
      <Navbar />

      <div className="py-8">

        <div className="mx-auto grid max-w-screen-lg gap-8 sm:w-4/5 md:w-2/3">

          <Tabs.Root
            defaultValue={level || 'n5'}
            className="w-full "
          >
            {/* <div className="pb-8 text-5xl font-bold tracking-tight ">
              Kanji
            </div> */}
            <Tabs.List className="flex  gap-2 rounded-lg  p-1">
              {
                jlptLevel?.map((list) => {
                  return (
                    <Link
                      href={`/jlpt/${list.level}/kanji`}
                      key={list.id}
                    >
                      <Tabs.Trigger
                        value={list.level}
                        className="rounded-md px-5 py-2 text-sm font-medium capitalize text-gray-600 transition hover:bg-white data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow"
                      >
                        {list.level}
                      </Tabs.Trigger>
                    </Link>
                  );
                },
                )
              }
            </Tabs.List>

          </Tabs.Root>
          <div className="mt-1  text-2xl ">
            <div className="pb-0 font-semibold text-[#131D2E]">
              {' '}
              JLPT
              {' '}
              <span className="capitalize">{level}</span>
              {' '}
              Kanji List – Meanings & Readings | KanjiGym
            </div>
            {' '}
            <div className="pt-4 text-sm text-muted-foreground">
              Learn all JLPT
              {' '}
              <span className="capitalize">{level}</span>
              {' '}
              kanji with meanings, readings, example words, and quizzes. Practice beginner Japanese kanji and prepare for the JLPT
              {' '}
              <span className="capitalize">{level}</span>
              {' '}
              exam with KanjiGym.
            </div>
          </div>

          <div className="flex w-full ">
            <Tabs.Root
              defaultValue="normal"
              className="w-full "
            >

              <Tabs.List className="flex  gap-2 rounded-lg  p-1">
                <Tabs.Trigger

                  value="normal"
                  className="rounded-md px-5 py-2 text-sm font-medium capitalize text-gray-600 transition hover:bg-white data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow"
                >
                  Normal
                </Tabs.Trigger>
                <Tabs.Trigger

                  value="detail"
                  className="rounded-md px-5 py-2 text-sm font-medium capitalize text-gray-600 transition hover:bg-white data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow"
                >
                  Detail
                </Tabs.Trigger>
                <Tabs.Trigger

                  value="meaning"
                  className="rounded-md px-5 py-2 text-sm font-medium capitalize text-gray-600 transition hover:bg-white data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow"
                >
                  Meaning
                </Tabs.Trigger>
              </Tabs.List>

              <div className="mt-6 text-center">

                <Tabs.Content value="normal">
                  <div className="pt-4 text-lg text-muted-foreground">
                    <div className="grid grid-cols-4 gap-8 text-left md:grid-cols-6 lg:grid-cols-8">
                      {levelData?.map((list) => {
                        return (
                          <Link key={list.id} href={`/jlpt/${level}/kanji/${list.kanji}`}>
                            <FeatureCard title="" icon={list.kanji} />
                          </Link>
                        );
                      })}

                    </div>
                  </div>
                </Tabs.Content>
                <Tabs.Content value="detail">
                  <div className="pt-4 text-lg text-muted-foreground">
                    <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-1 lg:grid-cols-2">
                      {levelData?.map((list) => {
                        return (
                          <Link key={list.id} href={`/jlpt/${level}/kanji/${list.kanji}`}>
                            <div className="rounded-xl border border-border bg-card p-4 text-[16px]">
                              <div className="text-[24px] font-bold text-[#363636]">
                                {list.kanji}
                              </div>

                              <div className="py-2">
                                {list?.meaning || '-'}
                              </div>

                              <div className="flex flex-col gap-2 text-sm">
                                <div className="flex items-center">
                                  <div className="font-semibold">
                                    On  :
                                  </div>
                                  {' '}
                                  {list?.onyomi?.join(', ') || '-'}
                                </div>
                                <div className="flex items-center">
                                  <div className="font-semibold">
                                    Kun:
                                  </div>
                                  {' '}
                                  {list?.kunyomi?.join(', ') || '-'}
                                </div>
                              </div>

                              {/* <div className="my-3 w-8 border-t border-purple-400" /> */}

                              {/* <div className="mt-4 text-[36px] text-lg">{props.children}</div> */}
                            </div>
                          </Link>
                        );
                      })}

                    </div>
                  </div>
                </Tabs.Content>

                <Tabs.Content value="meaning">
                  <div className="pt-4 text-lg text-muted-foreground">
                    <div className="grid grid-cols-3  gap-8 text-left md:grid-cols-6 lg:grid-cols-6">
                      {levelData?.map((levelList) => {
                        return (
                          <Link key={levelList.id} href={`/jlpt/${level}/kanji/${levelList.kanji}`}>
                            <FeatureCard title="" icon={levelList.kanji}>
                              <div className=" text-center text-xs capitalize">{levelList.meaning.split(/[,;]/)?.[0]}</div>
                            </FeatureCard>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </Tabs.Content>

              </div>

            </Tabs.Root>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default IndexPage;
