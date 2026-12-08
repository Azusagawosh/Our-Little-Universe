export type Memory = { date: string; title: string; description: string; image: string | null; imageHint: string }
const publicBase = import.meta.env.BASE_URL

export const memories: Memory[] = [
  { date: 'НАШЕ НАЧАЛО · ДАТА', title: 'Момент, когда всё началось', description: 'Кажется, тогда я ещё не знал, что впереди — целая вселенная. Но рядом с тобой обычный день вдруг стал особенным.', image: `${publicBase}images/story-01.png`, imageHint: 'Фото №1' },
  { date: 'ОДИН ИЗ ТЕХ ДНЕЙ', title: 'Мир, который стал нашим', description: 'Наша маленькая традиция, любимый маршрут или то самое смешное воспоминание — здесь будет жить всё, что греет сердце.', image: `${publicBase}images/story-02.png`, imageHint: 'Фото №2' },
  { date: 'СЕГОДНЯ И ВСЕГДА', title: 'И всё, что ещё впереди', description: 'Каждый новый день рядом с тобой становится ещё одной главой, которую мне хочется перечитывать снова и снова.', image: `${publicBase}images/story-03.png`, imageHint: 'Фото №3' },
]
