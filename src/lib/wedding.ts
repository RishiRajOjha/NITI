export const WEDDING = {
  brand: "NiTi Ki Shaadi",
  bride: "Aditi Ojha",
  groom: "Nihar Chalana",
  brideShort: "Aditi",
  groomShort: "Nihar",
  dateLabel: "Saturday, 12 December 2026",
  dateRange: "10–12 December 2026",
  dateISO: "2026-12-12T19:00:00+05:30",
  venue: "Sadul Club, Bikaner",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "family", label: "Our Story" },
  { id: "events", label: "Celebrations" },
  { id: "venue", label: "Guest Guide" },
  { id: "gallery", label: "Gallery" },
  { id: "blessings", label: "Blessings" },
];

export type EventDay = {
  day: string;
  date: string;
  featured?: boolean;
  items: { name: string; time: string; note?: string }[];
};

export const EVENT_DAYS: EventDay[] = [
  {
    day: "Day One · Thursday",
    date: "10 December 2026",
    items: [
      { name: "Tilak Ceremony", time: "4:00 PM" },
      { name: "Sagai · Engagement", time: "6:00 PM" },
    ],
  },
  {
    day: "Day Two · Friday",
    date: "11 December 2026",
    items: [
      { name: "Mandap Sthapana · Haldi", time: "1:00 PM" },
      { name: "Mehendi · Sangeet", time: "6:00 PM" },
    ],
  },
  {
    day: "Day Three · Saturday",
    date: "12 December 2026",
    featured: true,
    items: [
      { name: "Baraat Arrival · Dwar Puja", time: "5:30–7:30 PM" },
      { name: "Shubh Vivah · Wedding Ceremony", time: "7:00 PM" },
      { name: "Preetibhoj · Wedding Feast", time: "7:30 PM onwards" },
      {
        name: "Pani Grahan Sanskar · Kanyadaan",
        time: "12:30–3:30 AM",
        note: "After midnight, into Sunday, 13 December",
      },
    ],
  },
];

export const STORY = [
  {
    chapter: "Thursday · Day One",
    title: "Tilak & Sagai",
    text: "The celebrations begin with family blessings and the engagement ceremony",
  },
  {
    chapter: "Friday · Day Two",
    title: "Haldi, Mehendi & Sangeet",
    text: "A day of colour, cherished traditions, music and togetherness",
  },
  {
    chapter: "Saturday · Day Three",
    title: "Shubh Vivah",
    text: "Join us in Bikaner as the wedding celebrations reach their most special moment",
  },
];

export const FAMILIES = [
  {
    side: "Bride Side",
    monogram: "A",
    name: "Ojha Family",
    heritage: "Rohtas · Bihar",
    parents: "Daughter of Shri Arun Kumar Ojha & Smt. Seema Ojha",
    text: "The Ojha family warmly invites you to bless Aditi and share in the joy of this auspicious occasion",
  },
  {
    side: "Groom Side",
    monogram: "N",
    name: "Chalana Family",
    heritage: "Bikaner · Punjabi",
    parents: "Son of Late Shri Sanjay Chalana & Smt. Aarti Chalana",
    text: "The Chalana family welcomes you to celebrate Nihar and the union of our families",
  },
];

export const VENUES = [
  {
    title: "All Wedding Celebrations",
    place: "Sadul Club",
    address: "Veer Durgadas Circle, Civil Lines, Bikaner, Rajasthan",
    query: "Sadul Club, Veer Durgadas Circle, Civil Lines, Bikaner, Rajasthan",
  },
];
