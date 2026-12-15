import flatN2Json from './flatn2.json';
import flatN3Json from './flatn3.json';
import flatN4Json from './flatn4.json';
import flatN5Json from './flatn5.json';
import N2Json from './n2.json';
import N3Json from './n3.json';
import N4Json from './n4.json';
import N5Json from './n5.json';

export const kanjiData = {
  // n1: N1Json,
  n2: N2Json,
  n3: N3Json,
  n4: N4Json,
  n5: N5Json,
};
export const flatKanjiData = {
  // n1: N1Json,
  n2: flatN2Json,
  n3: flatN3Json,
  n4: flatN4Json,
  n5: flatN5Json,
};

export const jlptLevel = [
  {
    id: 1,
    level: 'n5',
    rate: 'Beginner',
    active: true,
  },
  {
    id: 2,
    level: 'n4',
    rate: 'Elementary',
    active: true,
  },
  {
    id: 3,
    level: 'n3',
    rate: 'Intermediate',
    active: true,
  },
  {
    id: 4,
    level: 'n2',
    rate: 'Advanced',
    active: true,
  },
  {
    id: 5,
    level: 'n1',
    rate: 'Native',
    active: false,
  },
];

export const testSets = [
  {
    id: 1,
    level: 'n5',
    label: 'Test 1',
    active: true,
  },
  {
    id: 2,
    level: 'n4',
    label: 'Test 2',
    active: true,
  },
  {
    id: 3,
    level: 'n3',
    label: 'Test 3',
    active: true,
  },
  {
    id: 4,
    level: 'n2',
    label: 'Test 4',
    active: true,
  },
  {
    id: 5,
    level: 'n1',
    label: 'Test 5',
    active: false,
  },
];
