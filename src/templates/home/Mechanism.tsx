import { Section } from '@/features/landing/Section';

export const Mechanism = () => {
  return (

    <Section className="py-16">
      <div className="pb-16 text-center text-5xl font-bold tracking-tight ">
        How it works ?
      </div>
      <div className="grid  gap-8 text-center md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            id: 1,
            step: '01',
            title: 'Choose Your Level',
            description: 'Improve your Japanese skills with a simple and effective learning process.',
            bg_color: 'bg-blue-300',
          },
          {
            id: 2,
            step: '02',

            title: 'Practice & Learn',
            description: 'Select your JLPT level from N5 to N1 and find practice materials that match your Japanese proficiency.',
            bg_color: 'bg-blue-300',
          },
          {
            id: 3,
            step: '03',

            title: 'Improve Every Day',
            description: 'Challenge yourself with interactive sets. Test your knowledge and learn from your mistakes.',
            bg_color: 'bg-blue-300',
          },
        ]?.map((list, index) => {
          //   link: '/quiz',

          return (
            <div key={index}>
              <div className={`rounded-xl bg-slate-100 px-4 py-8 ${list.id === 2 ? 'mt-16' : list.id === 3 ? 'mt-32' : ''}`}>
                <div className={`rounded-md ${list.bg_color} m-auto w-max p-2  text-2xl font-bold capitalize text-white`}>
                  {list.step}
                </div>

                <div className="mt-4 text-xl font-semibold">
                  {list.title}
                </div>
                {/* <div className="mt-6">{props.buttons}</div> */}
                <div className="mt-2 grid gap-2">

                  <div>{list.description}</div>

                </div>
              </div>

            </div>

          );
        })}

      </div>
    </Section>

  );
};
