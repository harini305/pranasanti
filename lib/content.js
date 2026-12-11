// All copy comes from pranasanti.com (see docs/source-audit/03-content-inventory.md).
// Long passages are condensed; every price, time, inclusion and name is kept.

export const site = {
  name: 'Pranasanti',
  email: 'luh@pranasanti.com',
  whatsappDisplay: '+62 878-6247-3476',
  whatsappNumber: '6287862473476',
  address: 'Jl. Anak Agung Rai, Silungan, Ubud, Bali',
  studio: 'Pranasanti Yoga & Meditation Studio',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/prana_santi_official/' },
    { label: 'Facebook', href: 'https://www.facebook.com/Pranasanti-Yoga-145602872286109/' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCBLnNbeSIn8F1A58gzyJB1A' },
  ],
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'retreats', label: 'Day retreats' },
  { id: 'tours', label: 'Tours' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'team', label: 'Team' },
];

export const heroSlides = [
  { src: '/img/hero-purification', alt: 'Guests bathing under the holy-water spouts of a Balinese spring temple', pos: '62% 40%', posM: '68% 50%' },
  { src: '/img/hero-sunrise-yoga', alt: 'Sunrise yoga above the sea of clouds at Mount Batur', pos: '70% 50%', posM: '72% 50%' },
  { src: '/img/hero-lake-batur', alt: 'Lake Batur and the caldera ridge under morning cloud', pos: '50% 45%', posM: '40% 50%' },
  { src: '/img/hero-batur-ridge', alt: 'A Pranasanti group raising their arms above Lake Batur and Mount Batur', pos: '55% 50%', posM: '55% 50%' },
];

export const harmonies = [
  { id: 'people', label: 'People', line: 'Harmony among people', img: '/img/about-people.webp', alt: 'Luh Manis praying with guests during a temple ceremony', pos: '50% 30%' },
  { id: 'nature', label: 'Nature', line: 'Harmony with nature and the environment', img: '/img/about-nature.webp', alt: 'A quiet forest path in the Kintamani highlands', pos: '50% 50%' },
  { id: 'god', label: 'God', line: 'Harmony with God', img: '/img/about-god.webp', alt: 'Guests in ceremonial dress at a moss-covered Balinese temple', pos: '50% 45%' },
];

export const dayRetreats = [
  {
    name: 'Authentic Wellness Day Retreat',
    price: 'Rp 1.550.000',
    time: '8:00 am – 4:00 pm',
    duration: '8 hours',
    img: '/img/retreat-wellness-day.webp',
    alt: 'Guests in saffron sarongs at a waterfall purification pool',
    pos: '50% 50%',
    summary: 'Holy water purification at a temple, then a healthy brunch and spa treatment at a lush green resort.',
    included: ['Water Purification Ceremony', 'Ceremony & Blessing at Temple', 'Yoga Session', 'Healthy Set Menu Brunch'],
  },
  {
    name: 'Meditation with a Shaman',
    price: 'Rp 1.550.000',
    time: '6:00 am – 2:00 pm',
    duration: '8 hours',
    img: '/img/retreat-shaman.webp',
    alt: 'Two guests in temple dress praying with flowers in their hands',
    pos: '50% 35%',
    summary: 'Holy water cleansing and a temple blessing, breakfast, then a reading with the shaman.',
    included: ['Water Purification Ceremony', 'Ceremony & Blessing at Temple', 'Healthy Set Menu Brunch'],
    note: 'Bring a towel and a swimsuit. Entering temples during menstruation is prohibited.',
  },
  {
    name: 'The Touch of Usada Bali',
    price: 'Rp 1.600.000',
    time: '8:00 am – 2:00 pm',
    duration: '6 hours',
    img: '/img/retreat-usada.webp',
    alt: 'A healer pouring holy water over a guest beside a jungle waterfall',
    pos: '50% 40%',
    summary: 'Sacred Balinese healing: purification, a boreh herbal body wrap and a sound healing mantra.',
    included: ['Water Purification Ceremony', 'Healthy Set Menu of Brunch', 'Body Scrub with Balinese Herbal Treatment', 'Sound & Healing Mantra'],
  },
  {
    name: 'Wellness Escape',
    price: 'Rp 1.550.000',
    time: '4:00 am – 12:00 pm',
    duration: '8 hours',
    img: '/img/retreat-escape.webp',
    alt: 'A silhouette greeting the sunrise on Mount Batur',
    pos: '72% 50%',
    summary: 'Sunrise on Mount Batur with meditation and yoga, a boat to the Lake Temple, then a boreh wrap.',
    included: ['Mount Batur Trekking Guide', 'Healthy Set Breakfast', 'Boat Ride to Lake Temple', 'Wellness Wrap Spa Treatment'],
  },
];

// Times are hours after midnight, for the dawn clock.
export const tours = [
  {
    id: 'ancient-wisdom',
    name: 'Ancient Wisdom and Culture Tour',
    depart: '3:00 am',
    duration: '8 hours',
    price: 'Rp 1.500.000',
    img: '/img/tour-ancient-wisdom.webp',
    alt: 'A local fisherman’s boat carrying guests across Lake Batur',
    summary: 'A sunrise trek to the Batur Caldera, medicinal plants on the way down, and a fisherman’s boat to the Lake Temple for a blessing from the Priest.',
    includes: 'Transport, Breakfast, Ceremony & Temple Attire',
    bring: 'Loose comfortable clothing, Shoes for Hiking, Camera',
    available: 'Monday to Saturday, 24 hours notice',
    start: 3, end: 11,
    stops: [
      { t: 3, time: '3:00 am', text: 'Hotel pick-up from Ubud' },
      { t: 4.5, time: 'Dawn', text: 'One-hour trek to the Batur Caldera' },
      { t: 6, time: 'Sunrise', text: 'Meditation and silence, views across the sea to Lombok' },
      { t: 7.5, time: 'Morning', text: 'Breakfast, then medicinal herbs on the way down' },
      { t: 9, time: 'Lake', text: 'A fisherman takes us by boat to the Lake Temple' },
      { t: 11, time: 'Midday', text: 'Drive back to Ubud, fresh fruit from local farmers' },
    ],
  },
  {
    id: 'nature-walk',
    name: 'Mindful and Compassionate Nature Walk',
    depart: '4:30 am',
    duration: '7 hours',
    price: 'Rp 1.500.000',
    img: '/img/tour-nature-walk.webp',
    alt: 'A group walking through tall woodland in the Kintamani crater basin',
    summary: 'A silent, barefoot walk through the woodland around Mount Abang, in the footsteps of the Bali Mula, giving back by releasing birds and fish and planting trees.',
    includes: 'Transport, Breakfast, Ceremony & Temple Attire',
    bring: 'Loose comfortable clothing, Swim Suit, Sneakers, Waterproof Sandals, Camera',
    available: 'Monday to Saturday, 24 hours notice',
    start: 4.5, end: 11.5,
    stops: [
      { t: 4.5, time: '4:30 am', text: 'Hotel pick-up from Ubud' },
      { t: 6.5, time: 'Morning', text: 'Woodland around Mount Abang, in the volcanic crater basin' },
      { t: 8, time: 'Walk', text: 'Mindful, silent walking barefoot with the five elements' },
      { t: 9.5, time: 'Giving', text: 'Release birds and fish, plant trees' },
      { t: 11.5, time: 'Midday', text: 'Back in Ubud' },
    ],
  },
  {
    id: 'stillness',
    name: 'Spiritual and Stillness Tour',
    depart: '6:00 am',
    duration: '8 hours',
    price: 'Rp 1.500.000',
    img: '/img/tour-stillness.webp',
    alt: 'Stone temple guardians wrapped in cloth at a Balinese water temple',
    summary: 'A cleansing ritual at Mengening, the water temple whose name means stillness, then a local Shaman reads your palm and birth date while Manis translates.',
    includes: 'Transport, Breakfast, Ceremony & Temple Attire',
    bring: 'Bathing suit, sarong, camera',
    available: 'Subject to availability',
    start: 6, end: 14,
    stops: [
      { t: 6, time: '6:00 am', text: 'Meet and drive to Mengening water temple' },
      { t: 7.5, time: 'Temple', text: 'Cleansing ritual: let go of what no longer serves you' },
      { t: 10, time: 'Ubud', text: 'A delicious breakfast' },
      { t: 11.5, time: 'Shaman', text: 'Palm and birth-date reading, translated by Manis' },
      { t: 14, time: '2:00 pm', text: 'Back in Ubud' },
    ],
  },
  {
    id: 'sunrise-blessings',
    name: 'Sunrise Blessings',
    depart: '2:30 am',
    duration: '10 hours',
    price: 'Rp 1.500.000',
    img: '/img/tour-sunrise-blessings.webp',
    alt: 'Guests watching the sun rise over Mount Batur',
    summary: 'Climb Mount Batur to greet the sun, then a holy water bath at Mengening temple: the mountain and the water, Segara Gunung.',
    includes: 'Transport, Breakfast, Ceremony & Temple Attire',
    bring: 'Hiking shoes, jacket, camera, sun cream',
    available: '24 hours advance notice',
    start: 2.5, end: 12,
    stops: [
      { t: 2.5, time: '2:30 am', text: 'Pick up around Ubud' },
      { t: 3.5, time: '3:30 am', text: 'Start point, briefing on trekking and safety' },
      { t: 6.5, time: '6:30 am', text: 'Crater summit, sunrise and a healthy breakfast' },
      { t: 7.5, time: '7:30 am', text: 'Trek to the crater and summit, back to the finish' },
      { t: 9.5, time: '9:30 am', text: 'Drive to Mengening temple' },
      { t: 11, time: '11:00 am', text: 'Water blessing at the natural holy pool' },
      { t: 12, time: '12:00 pm', text: 'Return to hotels' },
    ],
  },
];

export const experiences = [
  {
    id: 'retreats',
    tab: 'Personalised retreats',
    title: 'Uniquely Balinese retreats',
    text: 'Over three or six days Manis guides you through yoga, meditation and spiritual activities that connect you back to nature, back to God, and most importantly back to yourself. Healthy meals included; activities may include Balinese massage, a visit to a local Shaman, a water purification and one of our day tours.',
    price: ['Contact for a quote and example itinerary'],
    topic: 'Personalised retreat',
    imgs: [
      { src: '/img/exp-retreat-a.webp', alt: 'Lake Batur in the early morning light' },
      { src: '/img/exp-retreat-b.webp', alt: 'Luh Manis giving a blessing to guests by the sea' },
      { src: '/img/exp-retreat-c.webp', alt: 'Guests meditating with the volcano behind them' },
    ],
  },
  {
    id: 'organizer',
    tab: 'Retreat organizer',
    title: 'For retreat organizers',
    text: 'Bring your retreat deep into the real Bali. We suggest places that fit your retreat, ancient healing, sacred spaces, Balinese art and creativity, and ways to explore nature off the beaten track.',
    price: ['Contact for price'],
    topic: 'Retreat organizer',
    imgs: [
      { src: '/img/exp-organizer-a.webp', alt: 'A priest blessing a guest during a ceremony' },
      { src: '/img/exp-organizer-b.webp', alt: 'Guests bathing together beneath a waterfall' },
      { src: '/img/exp-organizer-c.webp', alt: 'A retreat group in temple dress praying' },
    ],
  },
  {
    id: 'camp',
    tab: 'Sunrise yoga camp',
    title: 'Weekend sunrise yoga camp',
    text: 'Tents and hammocks overlooking Lake Batur and four mountain peaks. Sunrise yoga, hikes in the Caldera Mountains with local tribal communities as our hosts, and an evening fire ceremony with story telling, dance and chant.',
    price: ['Contact for price', 'A non alcohol event; good physical condition needed'],
    topic: 'Weekend sunrise yoga camp',
    imgs: [
      { src: '/img/exp-camp-a.webp', alt: 'Morning meditation on a terrace above the sea of clouds' },
      { src: '/img/exp-camp-b.webp', alt: 'Guests in a low lunge with the Batur peaks behind them' },
      { src: '/img/exp-camp-c.webp', alt: 'Luh Manis seated in front of Mount Batur' },
    ],
  },
  {
    id: 'canang',
    tab: 'Canang sari making',
    title: 'Making Balinese canang sari',
    text: 'Harvest flowers and leaves in our garden, dress in Balinese clothes and learn to make the daily offerings and what they mean. Tea or coffee, a Balinese sweet and all materials included.',
    price: ['Rp. 200.000 for a single guest', 'Rp. 950.000 for groups of 2 to 5 people', '90 minutes'],
    topic: 'Canang sari making',
    imgs: [
      { src: '/img/exp-canang-a.webp', alt: 'Hands placing a canang sari offering with incense' },
      { src: '/img/exp-canang-b.webp', alt: 'A guest holding an offering tray at a waterfall' },
      { src: '/img/exp-canang-c.webp', alt: 'Frangipani and flower petals floating in a bowl' },
    ],
  },
  {
    id: 'healing',
    tab: 'Balinese healing',
    title: 'Authentic Balinese healing',
    text: 'In our garden retreat space you meet our in-house healer and share a traditional blessing prayer, then a healing journey tailored to you, ending with deep healing sounds. For balancing energy, calming the mind and clearing blockages.',
    price: ['Contact for price'],
    topic: 'Authentic Balinese healing',
    imgs: [
      { src: '/img/exp-healing-a.webp', alt: 'Wayan Netty playing a singing bowl', pos: '50% 30%' },
      { src: '/img/exp-healing-b.webp', alt: 'A Balinese massage in a jungle spa' },
      { src: '/img/exp-healing-c.webp', alt: 'A healer working with a guest', pos: '50% 35%' },
    ],
  },
  {
    id: 'yoga',
    tab: 'Private yoga',
    title: 'Private and group yoga',
    text: 'Gentle hatha and prana yoga and meditation with our teachers. We are currently only available for private bookings or group bookings: tell us your date and group size.',
    price: ['Contact for price'],
    topic: 'Private yoga class',
    imgs: [
      { src: '/img/exp-yoga-a.webp', alt: 'A group practising yoga outdoors in the early light' },
      { src: '/img/exp-yoga-b.webp', alt: 'A teacher in prayer pose on a wooden studio floor' },
      { src: '/img/exp-yoga-c.webp', alt: 'Raldo in an arm balance' },
    ],
  },
];

export const team = [
  {
    id: 'manis',
    name: 'Luh Manis',
    role: 'Founder, Jero priestess',
    img: '/img/team-luh-manis.webp',
    pos: '50% 25%',
    facts: [
      'Born and raised in Bali, a trained Jero who leads ceremonies in her community',
      '200 hour yoga teacher training with Shakti Mhi at Prana Yoga College',
      'Teaches hatha and prana yoga, and meditation, full-time',
    ],
    quote: 'It is my purpose to share my views, knowledge and wisdom from Bali, to everyone I meet.',
  },
  {
    id: 'wayan',
    name: 'Wayan Netty',
    role: 'Yoga teacher and sound healer',
    img: '/img/team-wayan.webp',
    pos: '50% 30%',
    facts: [
      'YTT (250 hours) in 2011 with Bali Yoga foundation',
      'Qigong (50 hours) at Bali Qigong Academy in 2021',
      'Teaching at hotels, resorts and studios around Bali since 2011',
    ],
  },
  {
    id: 'raldo',
    name: 'Raldo',
    role: 'Yoga teacher',
    img: '/img/team-raldo.webp',
    pos: '45% 40%',
    facts: [
      'From Manado, North Sulawesi; found yoga in 2014',
      '300hr training with Gokul Yoga (2017) and 200hr in Rishikesh, India (2018)',
      'Resident teacher at Yoga Saraswati and Amandari Resort',
    ],
  },
  {
    id: 'ena',
    name: 'Gek Ena',
    role: 'Spiritual guide',
    img: '/img/team-gek-ena.webp',
    pos: '50% 30%',
    facts: [
      'Originally from Singaraja, in the north of Bali',
      'Joined the Pranasanti team in 2020',
      'Guides guests in their spiritual and cultural discovery of Bali',
    ],
    quote: 'Doing this trip with people from all around world just so amazing.',
  },
];

export const topics = [
  ...dayRetreats.map((d) => d.name),
  ...tours.map((t) => t.name),
  ...experiences.map((e) => e.topic),
  'Something else',
];

export const cancellation = [
  { title: 'Full refund', text: 'Cancel more than 48 hours before your booking to receive a 100% refund.' },
  { title: 'Partial refund', text: 'Cancel more than 24 hours before your booking to receive a 50% refund.' },
  { title: 'No refund', text: 'Cancellations made less than 24 hours before the booking are non-refundable.' },
];
