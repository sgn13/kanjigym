import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';

import { flatKanjiData } from '@/constants/kanji';
import KanjiQuiz from '@/features/kanji/KanjiQuiz';
import QuestionCountSelector from '@/features/kanji/QuestionCountSelector';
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
  };
  searchParams: {
    questions?: string;
  };
};

const IndexPage = async (props: Props) => {
  unstable_setRequestLocale(props.params.locale);

  const { level } = await props.params;

  const levelData = flatKanjiData[level as keyof typeof flatKanjiData] || [];

  const questionCount = Number(props.searchParams.questions) || 5;

  return (
    <>
      {/* <DemoBanner /> */}
      <Navbar />
      <QuestionCountSelector
        level={level}
        currentCount={questionCount}
      />
      <KanjiQuiz level={level} levelData={levelData} questionCount={questionCount} />
      <Footer />
    </>
  );
};

export default IndexPage;
