import { create } from "zustand";

const initDiaries = [
  {
    id: '1',
    title: 'first diary',
    content: 'This is my first diary!',
    date: '2026.03.16 16:21',
    photo: null,
  },
  {
    id: '2',
    title: 'vanilla thump stick',
    content: 'My friends brought a vanilla thump stick to class today.',
    date: '2026.03.17 17:54',
    photo: null,
  },
  {
    id: '3',
    title: 'museum tour',
    content: 'I went to the museum today saw lots of little houses.',
    date: '2026.03.18 14:08',
    photo: null,
  },
  {
    id: '4',
    title: 'drawing floor plan',
    content: 'I started drawing the floor plan of the little house.',
    date: '2026.03.18 19:32',
    photo: null,
  },
  {
    id: '5',
    title: 'a lazy day',
    content: 'I want to sleepppppppp!',
    date: '2026.03.20 09:20',
    photo: null,
  },
  {
    id: '6',
    title: 'a lazy day',
    content: 'I want to sleep again!!!!!!',
    date: '2026.03.20 12:55',
    photo: null,
  },
  {
    id: '7',
    title: 'Today is Tuesday',
    content: 'I have to go to school. sad',
    date: '2026.03.24 10:55',
    photo: null,
  },
  {
    id: '8',
    title: 'art museum',
    content: 'I went to the art museum today.',
    date: '2026.03.25 9:50',
    photo: null,
  },
  {
    id: '9',
    title: 'small clothes for little doll',
    content: 'I successfully weave my first small clothes.',
    date: '2026.03.26 22:15',
    photo: null,
  },
  {
    id: '10',
    title: 'tired day',
    content: 'tired',
    date: '2026.03.27 16:42',
    photo: null,
  },
];


const useDiaryStore = create((set) => ({
    diaries: initDiaries,
    updateDiary: (id, title, content, date, photo) => set((state) => ({
        diaries: state.diaries.map(
          diary => diary.id === id ? {...diary, title, content, date, photo} : diary),
    })),
    createDiary: (title = 'New Diary', content = '') => {
        // const newId = (initDiaries.length + 1);
        const newID = String(Date.now());
        const newDiary = {
            id: newID, title, content, date: newID, photo: null,
        };
        set((state) => ({
            diaries: [...state.diaries, newDiary],
        }));
        return newDiary;
    },
}));

export default useDiaryStore;