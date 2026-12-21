const cards = [
  {
    id: 1,
    title: 'Солнце',
    description: 'Свет доходит до Земли за 8 минут 20 секунд.',
    color: 'yellow',
  },
  {
    id: 2,
    title: 'Юпитер',
    description: 'Внутри поместилось бы больше 1300 Земель.',
    color: 'orange',
  },
  {
    id: 3,
    title: 'Луна',
    description: 'Всегда обращена к Земле одной стороной.',
    color: 'gray',
  },
  {
    id: 4,
    title: 'Марс',
    description: 'Его спутники называются Фобос и Деймос.',
    color: 'pink',
  },
  {
    id: 5,
    title: 'Венера',
    description: 'Оборот вокруг оси длится дольше года на Венере.',
    color: 'orange',
  },
  {
    id: 6,
    title: 'Сатурн',
    description: 'Кольца состоят в основном из частиц льда.',
    color: 'green',
  },
  {
    id: 7,
    title: 'Нептун',
    description: 'Год длится примерно 165 земных лет.',
    color: 'blue',
  },
  {
    id: 8,
    title: 'Меркурий',
    description: 'Ближайшая к Солнцу планета.',
    color: 'gray',
  },
]
export function filterCards(query) {
  const search = query.toLowerCase()
  return cards.filter(
    ({ title, description }) =>
      title.toLowerCase().includes(search) ||
      description.toLowerCase().includes(search),
  )
}
