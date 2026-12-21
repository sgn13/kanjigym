import { kanjiData } from '@/constants/kanji';

export function getDailyKanji() {
  const today = new Date();

  const kanjiLevels = ['n1', 'n2', 'n3', 'n4', 'n5'] as const;

  const dateString = today.toISOString().slice(0, 10);

  // Create a deterministic number from today's date
  const seed = Number(dateString.replaceAll('-', ''));

  // Select JLPT level
  // const levels = Object.keys(kanjiLevels);
  // const levelIndex = seed % levels.length;

  const levelIndex = seed % kanjiLevels.length;
  const selectedLevel = kanjiLevels[levelIndex];

  // const selectedLevel = kanjiData[levelIndex] as keyof typeof kanjiData;

  // Select kanji from that level
  const kanjiArray = kanjiData[selectedLevel as keyof typeof kanjiData];
  const kanjiIndex = Math.floor(seed / 10) % kanjiArray.length;

  return {
    level: selectedLevel,
    kanji: kanjiArray[kanjiIndex],
  };
}
