import 'server-only'

const dictionary = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  ru: () => import('@/dictionaries/ru.json').then((module) => module.default),
}

export const getDictionary = async (locale: 'en' | 'ru') => {
  return dictionary[locale]();
}