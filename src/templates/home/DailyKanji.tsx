import { Section } from '@/features/landing/Section';
import { getDailyKanji } from '@/scripts/dailyKanji';

export const DailyKanji = () => {
  const daily_kanji = getDailyKanji();
  return (

    <Section className="py-16">
      <div className="pb-16 text-center text-4xl font-semibold tracking-tight ">
        Daily Kanji
      </div>
      <div className="grid  gap-8  md:grid-cols-2 lg:grid-cols-12">

        <div className="col-span-5 rounded-xl bg-slate-100 px-4 py-8 text-center ">
          <div className="m-auto  w-max rounded-md p-2  text-9xl  capitalize ">
            {daily_kanji?.kanji?.kanji}
          </div>

          <div className="m-auto mt-4 w-max rounded-lg bg-[#CA16D7] px-2 py-1 text-xl font-semibold capitalize text-white">
            {daily_kanji?.kanji?.meaning}

            {' '}
          </div>

        </div>

        <div className="col-span-7 rounded-xl bg-slate-100 px-4 py-8">

          <div className=" text-sm">

            <div>
              Onyomi:
              {' '}
              {daily_kanji?.kanji?.onyomi?.join(', ') || '-'}

            </div>
            <div>
              Kunyomi:
              {' '}
              {daily_kanji?.kanji?.kunyomi?.join(', ') || '-'}

            </div>
            {' '}
          </div>
          {/* <div className="mt-6">{props.buttons}</div> */}
          <div className="mt-2 grid gap-2">

            <div>
              <div className="font-semibold">
                Example
              </div>
              {daily_kanji?.kanji?.examples?.map((exampleList, index) => {
                return (
                  <div key={index} className="flex gap-2 text-sm">
                    <span>
                      <b>
                        {exampleList?.word}
                      </b>
                    </span>
                    <span className="text-[#ca15d7]">
                      (
                      {exampleList?.answer}
                      )
                    </span>
                    <span>
                      {exampleList?.meaning}
                    </span>

                  </div>
                );
              })}

              {/* <div className="font-semibold">
                Example sentence
              </div>
              <div>
                <div>
                  新しいことに挑戦します。
                </div>
                <div>
                  I challenge myself to try something new.
                </div>
              </div> */}

            </div>

          </div>
        </div>

      </div>

    </Section>

  );
};
