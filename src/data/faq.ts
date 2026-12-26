import { site } from '../config/site'
export const faq = [
  ['Is Paozzz completely vegetarian?', 'Yes. Paozzz offers a 100% vegetarian menu.'],
  [
    'What type of food does Paozzz serve?',
    'Paozzz serves Maharashtrian and Mumbai-inspired street food, along with sandwiches, Chinese food, pizza, momos, snacks, mocktails, shakes and other beverages.',
  ],
  [
    'What is Paozza?',
    'Paozza is the signature Paozzz creation that brings pao and pizza together in a street-food-inspired fusion.',
  ],
  ['Where is Paozzz located?', site.address],
  ['Does Paozzz offer takeaway?', 'Yes. The outlet offers dine-in and takeaway.'],
  ['Can I download the complete Paozzz menu?', 'Yes. Download the official menu PDF here.'],
  [
    'Can I open a Paozzz franchise in my city?',
    'Contact the Paozzz team to discuss potential opportunities in your city.',
  ],
  [
    'What is the investment required for a Paozzz franchise?',
    'Contact the Paozzz team to discuss investment requirements and available franchise opportunities.',
  ],
  [
    'How can I contact Paozzz?',
    'Call ' +
      site.phones.map((p) => '+91 ' + p).join(' or ') +
      ', or visit the official Instagram account.',
  ],
]
