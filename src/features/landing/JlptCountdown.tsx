'use client';

import { useEffect, useState } from 'react';

import { Chibi } from '@/templates/Chibi';

const JlptCounter = () => {
  const getDaysLeft = (year: number, month: number, day: number) => {
    const today = new Date();

    const todayDate = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const examDate = Date.UTC(year, month - 1, day);

    return Math.round((examDate - todayDate) / (1000 * 60 * 60 * 24));
  };

  // Inside your component:
  const [daysLeft1, setDaysLeft1] = useState<number | null>(null);
  const [daysLeft2, setDaysLeft2] = useState<number | null>(null);

  useEffect(() => {
    setDaysLeft1(getDaysLeft(2027, 7, 4));
    setDaysLeft2(getDaysLeft(2027, 12, 5));
  }, []);

  return (
    <>
      <div className="relative m-auto mb-4 mt-8 w-max rounded-xl bg-muted bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-4 text-center ">
        <div className="absolute left-[-64px] top-0">

          <Chibi />
        </div>

        <div className="  text-primary-foreground">

          {daysLeft1 !== null && (
            <div>
              <b>{daysLeft1}</b>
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
          )}
        </div>

        {/* <div className="mt-6">{props.buttons}</div> */}
      </div>

      <div className="m-auto w-max rounded-xl bg-muted bg-gradient-to-br  p-2 text-center">
        <div className="text-sm ">

          {daysLeft2 !== null && (
            <div>
              <b>{daysLeft2}</b>
              {' '}
              days left for JLPT
              {' '}

              <span>
                5
                <sup>th</sup>
                {' '}
                Dec, 2027
              </span>
            </div>
          )}

        </div>

        {/* <div className="mt-6">{props.buttons}</div> */}
      </div>
    </>

  );
};

export default JlptCounter;
