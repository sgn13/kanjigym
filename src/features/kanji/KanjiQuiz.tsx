'use client';
import { ReloadIcon } from '@radix-ui/react-icons';
import { getTranslations } from 'next-intl/server';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal, ModalContent } from '@/components/ui/modal';
import type { flatKanjiData } from '@/constants/kanji';

// type Question = (typeof props.levelData)[number];

type KanjiLevelData =
  (typeof flatKanjiData)[keyof typeof flatKanjiData];

type Question = KanjiLevelData[number];

type Props = {
  level: string;
  levelData: Question[];
  questionCount: number;
};

function shuffle<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j]!, result[i]!];
  }

  return result;
}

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

function generateOptions(
  current: Question,
  allWords: Question[],
): string[] {
  const wrongAnswers = Array.from(
    new Set(
      allWords
        .filter(
          word =>
            word.id !== current.id
            && word.answer !== current.answer,
        )
        .map(word => word.answer),
    ),
  );

  const selectedWrongAnswers = shuffle(wrongAnswers).slice(0, 3);

  return shuffle([
    ...selectedWrongAnswers,
    current.answer,
  ]);
}

const KanjiQuiz = (props: Props) => {
  // unstable_setRequestLocale(props.params.locale);

  const [score, setScore] = useState(0);

  const [open, setOpen] = useState(false);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const shuffle = <T,>(array: T[]) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const [questions, setQuestions] = useState<typeof props.levelData>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = questions[currentIndex];
  const isFinished = currentIndex >= questions.length;

  const handleNext = () => {
    setSelectedAnswer(null);
    setCurrentIndex(index => index + 1);
  };

  const options = useMemo(() => {
    if (!currentQuestion) {
      return [];
    }
    return generateOptions(currentQuestion, props.levelData);
  }, [currentQuestion]);

  // useEffect(() => {
  //   setQuestions(shuffle(props.levelData));
  // }, []);

  useEffect(() => {
    setQuestions(
      shuffle(props.levelData).slice(0, props.questionCount),
    );
    setSelectedAnswer(null);
    setCurrentIndex(0);
  }, [props.levelData, props.questionCount]);

  if (questions.length === 0) {
    return <div>Loading...</div>;
  }
  const restartGame = () => {
    setScore(0);
    setSelectedAnswer(null);
    setCurrentIndex(0);
    // setQuestions(shuffle(props.levelData));
    setQuestions(
      shuffle(props.levelData).slice(0, props.questionCount),
    );
    setOpen(false);
  };
  const handleAnswer = (currentQuestion: Question, option: string) => {
    if (selectedAnswer) {
      return;
    } // Prevent multiple clicks

    setSelectedAnswer(option);

    const isCorrect = option === currentQuestion.answer;

    if (isCorrect) {
      setScore(s => s + 1);
    }
  };

  if (isFinished) {
    return (
      <div className="flex min-h-[500px] items-center justify-center px-3">
        <div className="text-center">
          <h2 className="text-3xl font-bold">
            Quiz Complete!
          </h2>

          <p className="mt-4 text-xl">
            Score:
            {' '}
            {score}
            {' '}
            /
            {' '}
            {questions.length}
          </p>

          <Button
            onClick={restartGame}
            className="mt-8"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (

    <>
      {/* <DemoBanner /> */}

      <div className="px-3 py-16">

        <Modal open={open} onOpenChange={setOpen}>
          <ModalContent>
            <div className="flex flex-col items-center gap-8 text-center text-2xl font-semibold">
              <div className="text-center text-2xl font-semibold text-red-500">GAME OVER</div>
              <div className="text-center text-2xl font-semibold">

                Score :
                {' '}
                {score}
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={restartGame}
                aria-label="Restart game"
              >
                <ReloadIcon
                  className="size-8 text-yellow-500"
                  strokeWidth={3.5}
                />
              </Button>
            </div>

          </ModalContent>
        </Modal>

        <div className="mx-auto grid max-w-screen-lg gap-8 sm:w-4/5 md:w-2/3 lg:w-1/2">
          <div className="rounded-xl bg-muted bg-gradient-to-br from-blue-100 via-red-100 to-red-100 px-1 py-10">
            <div className="mx-auto w-4/5 md:w-2/3 lg:w-1/2">
              {/* {JSON.stringify(currentQuestion)} */}
              <div className="flex items-center gap-8 rounded-xl bg-muted bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400  ">
                <div className="p-8 text-3xl font-bold text-primary-foreground">
                  {currentQuestion?.kanji}
                </div>
                {/* {selectedAnswer
                ? (
                    <div className=" text-primary-foreground">
                      <div>
                        On:
                        {' '}
                        {currentQuestion?.onyomi?.join(',') || '-'}
                      </div>
                      <div>
                        Kun:
                        {' '}
                        {currentQuestion?.kunyomi?.join(',') || '-'}
                      </div>
                      <div>
                        Meaning:
                        {' '}
                        {currentQuestion?.meaning}
                      </div>
                    </div>
                  )
                : null} */}
              </div>
              <div className="mt-8 flex flex-col gap-4">
                {options?.map((list, index) => {
                  const isCorrect = list === currentQuestion?.answer;
                  const isSelected = list === selectedAnswer;
                  let bgColor = 'bg-white';

                  if (selectedAnswer) {
                    if (isCorrect) {
                      bgColor = 'bg-green-300 ';
                    } else if (isSelected) {
                      bgColor = 'bg-red-300 ';
                    }
                  }

                  return (
                    <button
                      key={list}
                      type="button"
                      className={`w-full rounded-xl border p-4 text-left ${bgColor}`}
                      onClick={() => {
                        if (selectedAnswer || !currentQuestion) {
                          return;
                        }
                        handleAnswer(currentQuestion, list);
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex items-center justify-center text-3xl font-bold">
                          {index + 1}
                        </span>
                        {list}
                      </div>
                    </button>
                  // <div
                  //   key={index}
                  //   className={`cursor-pointer rounded-xl border border-border bg-card p-4 ${bgColor}`}
                  //   onClick={() => {
                  //     if (!currentQuestion) {
                  //       return;
                  //     }
                  //     handleAnswer(currentQuestion, list);
                  //   }}
                  // >
                  //   <div className="flex gap-4">
                  //     <div className="relative inline-block">
                  //       <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold">
                  //         {index + 1}
                  //       </span>
                  //     </div>
                  //     <div>
                  //       {list}
                  //       {' '}
                  //       <br />
                  //     </div>
                  //   </div>
                  // </div>
                  );
                })}
                <div className="flex items-center justify-end gap-8">
                  <div>

                    {currentIndex + 1}
                    {' '}
                    /
                    {props.questionCount}
                  </div>
                  {isFinished
                    ? null
                    : (
                        <Button
                          disabled={!selectedAnswer}
                          onClick={handleNext}
                          className="self-end p-2 focus-visible:ring-offset-0"
                          variant="default"
                          aria-label="lang-switcher"
                        >
                          {currentIndex + 1 === props.questionCount && selectedAnswer ? 'View Score' : 'Next'}
                        </Button>
                      )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default KanjiQuiz;
