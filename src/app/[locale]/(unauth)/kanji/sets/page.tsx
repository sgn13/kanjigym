'use client';
import Link from 'next/link';

import { kanjiLevels, testSets } from '@/constants/kanji';
import { Section } from '@/features/landing/Section';
import { Footer } from '@/templates/Footer';
import { Navbar } from '@/templates/Navbar';

const IndexPage = () => {
  return (
    <>
      <Navbar />
      <Section>

        <div className="mb-8 text-2xl font-semibold">
          Set practice for JLPT Exam
        </div>
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-3">

          {
            kanjiLevels.map((list, index) => {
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
                                    <div className=" justify-between gap-2 underline underline-offset-4">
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
