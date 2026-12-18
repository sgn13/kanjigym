'use client';

import { useState } from 'react';

type Question = {
  id: number;
  kanji?: string;
  highlight: string;
  meaning: string;
  sentence: string;
  options: {
    value: string;
    label: string;
  }[];
  answer: string;
};

type Props = {
  questions: Question[];
};

export default function QuizClientReading({ questions }: Props) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId: number, option: string) => {
    if (submitted) {
      return;
    }

    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const score = questions.filter(
    question =>
      selectedAnswers[question.id] === question.answer,
  ).length;

  return (
    <div className="flex flex-col gap-4">
      {questions.map((question, index) => (
        <div key={question.id} className="mb-2 rounded-lg bg-card py-4">
          <div className="mb-3">
            <span className="mr-2 bg-fuchsia-600 px-4  text-white">

              {index + 1}
            </span>

            {/* {question.sentence} */}
            {question.sentence.split(question.highlight).map((part, index, arr) => (
              <span key={index} className="text-xl">
                {part}
                {index < arr.length - 1 && (
                  <span className="font-semibold  underline underline-offset-4">
                    {question.highlight}
                  </span>
                )}
              </span>
            ))}
          </div>
          {submitted && (
            <p className="my-2 text-sm font-bold">
              {question?.kanji}
              :
              {' '}
              {question?.meaning}
              {/* {selectedAnswers[question.id] === question.answer
                ? (
                    <span>
                      {question?.kanji}
                      :
                      {' '}
                      {question?.meaning}
                      ' ✓ Correct'
                    </span>
                  )
                : ' ✗ Incorrect'} */}
            </p>
          )}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {question.options.map((option) => {
              const selected
                = selectedAnswers[question.id] === option.value;

              const correct
                = question.answer === option.value;

              let style = 'border-border hover:bg-fuchsia-100';

              if (submitted && correct) {
                style = 'border-green-500 bg-green-100 text-green-800';
              } else if (submitted && selected && !correct) {
                style = 'border-red-500 bg-red-100 text-red-800';
              } else if (selected) {
                style = 'border-blue-500 bg-blue-100 text-blue-800';
              }

              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={submitted}
                  onClick={() =>
                    handleSelect(question.id, option.value)}
                  className={`rounded-lg border p-3 text-left transition ${style}`}
                >
                  {option.value}
                  .
                  {option.label}
                </button>
              );
            })}
          </div>

        </div>
      ))}

      {!submitted
        ? (
            <div className="rounded-lg bg-card p-4 text-center">

              <button
                onClick={handleSubmit}
                className="w-max  rounded-lg bg-blue-600 p-3 text-center text-white"
              >
                Submit Answers
              </button>
            </div>
          )
        : (
            <div className="rounded-lg bg-card p-4 text-center">
              <h2 className="text-xl font-bold">Your Result</h2>
              <p className="mt-2">
                Score:
                {' '}
                {score}
                {' '}
                /
                {' '}
                {questions.length}
              </p>
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setSubmitted(false);
                }}
                className="mt-3 rounded-lg bg-blue-600 px-5 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          )}
    </div>
  );
}
