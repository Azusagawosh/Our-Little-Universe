export type GalleryMemory = { title: string; caption: string; image: string | null; imageHint: string }
const publicBase = import.meta.env.BASE_URL

export const gallery: GalleryMemory[] = [
  { title: 'Твоё любимое место', caption: 'там, где мы вдвоём', image: `${publicBase}images/memory-01.png`, imageHint: `${publicBase}images/memory-01.png` },
  { title: 'Счастье в мелочах', caption: 'один очень хороший день', image: `${publicBase}images/memory-02.png`, imageHint: `${publicBase}images/memory-02.png` },
  { title: 'Наше приключение', caption: 'воспоминание на повторе', image: `${publicBase}images/memory-03.png`, imageHint: `${publicBase}images/memory-03.png` },
  { title: 'Моя любимая улыбка', caption: 'люблю этот кадр', image: `${publicBase}images/memory-04.png`, imageHint: `${publicBase}images/memory-04.png` },
  { title: 'Немного нашего мира', caption: 'и ещё миллион впереди', image: `${publicBase}images/memory-05.png`, imageHint: `${publicBase}images/memory-05.png` },
]
