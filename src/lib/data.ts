export const siteConfig = {
  name: "ARMA Vastu",
  taglineShort: "Where Universal Energy Flows Into Your Life",
  phone: "+91 98270 73330",
  phoneDelhi: "+91 93152 37432 (For Delhi office)",
  email: "madhuahuja987@gmail.com",
  hours: "8:00am - 9:00pm",
  days: "Mon - Sat",
  tagline:
    "Your path is illuminated by a road-map of stars. Acharaya Madhu Ahuja Ji is here to guide you!",
  logo: "/img/ARMA_VASTU.png",
  favicon: "/img/favicon.ico",
  instagram: {
    handle:
      process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "acharta_maddhuri_ahuja",
    url:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
      "https://www.instagram.com/acharta_maddhuri_ahuja/",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/service", label: "Service" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Heal Emotions",
    description:
      "Find remedies to cure lack of concentration , poor focus, loss of work drive, depression, anxiety, inability to be productive, long term physical health and more.",
    icon: "/img/icon5.svg",
    iconSize: "w-10 h-10",
  },
  {
    title: "Relationship Counselling",
    description:
      "Find remedies to reignite things with your significant other and move towards building a stronger and healthier relationship with your partner.",
    icon: "/img/icon2.svg",
    iconSize: "w-12 h-12",
    featured: true,
  },
  {
    title: "Psychic Reading",
    description:
      "A psychic reading is a specific attempt to discern information through the use of heightened perceptive abilities. Explore your possibilities with an experienced, authenticated psychic.",
    icon: "/img/icon3.svg",
    iconSize: "w-8 h-8",
  },
  {
    title: "Career Counselling",
    description:
      "Get astrological career counselling to save efforts and time and do financially better in the long run. From carrer in abroad to excelling academically in foreign Universities.",
    icon: "/img/icon4.svg",
    iconSize: "w-10 h-10",
  },
  {
    title: "Karma Kand",
    description:
      "Find remedies to reignite your positive surroundings with 10+ years of experience in ritual pujas, ritual Bhāratī havana, special sundarkand puja, navgrah puja and vastu puja.",
    icon: "/img/icon7.svg",
    iconSize: "w-14 h-14",
  },
  {
    title: "Medical Astrology",
    description:
      "Unlock the secrets of your health through the ancient science of Medical Astrology. By analyzing your astrological birth chart, we can gain deep insights into your physical being.",
    icon: "/img/blood-drop-svgrepo-com.svg",
    iconSize: "w-10 h-10",
  },
];

export const galleryFilters = [
  { id: "all", label: "Gallery" },
  { id: "certifications", label: "Certifications" },
  { id: "visits", label: "Visits" },
  { id: "poojan", label: "Poojan" },
];

export const galleryImages = [
  { src: "/img/poojan2.jpg", category: "poojan" },
  { src: "/img/poojan3.jpg", category: "poojan" },
  { src: "/img/poojan5.jpg", category: "poojan" },
  { src: "/img/poojan6.jpg", category: "poojan" },
  { src: "/img/poojan7.jpg", category: "poojan" },
  { src: "/img/poojan8.jpg", category: "poojan" },
  { src: "/img/poojan9.jpg", category: "poojan" },
  { src: "/img/certificate1.jpg", category: "certifications" },
  { src: "/img/certificate2.jpg", category: "certifications" },
  { src: "/img/certificate3.jpg", category: "certifications" },
  { src: "/img/certificate4.jpg", category: "certifications" },
  { src: "/img/certificate5.jpeg", category: "certifications" },
  { src: "/img/IMG_20240922_153726.jpg", category: "certifications" },
  { src: "/img/certificate6.jpeg", category: "certifications" },
  { src: "/img/visit1.jpeg", category: "visits" },
  { src: "/img/visit2.jpeg", category: "visits" },
  { src: "/img/visit3.jpeg", category: "visits" },
  { src: "/img/visit4.jpeg", category: "visits" },
  { src: "/img/visit5.jpeg", category: "visits" },
  { src: "/img/visit6.jpeg", category: "visits" },
  { src: "/img/visit7.jpeg", category: "visits" },
];

export const pricingPlans = [
  {
    title: "Body & Health",
    price: 500,
    originalPrice: 1500,
    features: [
      "Cure for depression",
      "Cure for anxiety",
      "Physical wellness",
      "Develop healthy mind",
    ],
    featured: false,
  },
  {
    title: "Vastu Shastra",
    price: 5000,
    originalPrice: 8500,
    features: [
      "Serene environment",
      "Auspicious layout",
      "Vastu for home",
      "Vastu for office",
    ],
    featured: true,
    popular: true,
  },
  {
    title: "Career Counselling",
    price: 1100,
    originalPrice: 2500,
    features: [
      "Academic Improvement",
      "Regain concentration",
      "Increased Productivity",
      "Career growth",
    ],
    featured: false,
  },
  {
    title: "Relationship Counselling",
    price: 5000,
    originalPrice: 6500,
    features: [
      "Better communication",
      "Strengthen Relation",
      "Better physicality",
      "Reignite passion",
    ],
    featured: true,
    popular: true,
  },
];

export const aboutContent = {
  subtitle: "Learn About Us",
  title: "Welcome to Vastu Consultants",
  paragraphs: [
    "The foundation of my journey in Vastu and astrology was built on a deep passion for helping others find balance and clarity in life. I am Acharaya Madhu Ahuja ji, a certified astrologer and vastu consultant with over 12 years of experience. Backed by numerous professional certifications and years of dedicated practice, I have guided countless individuals toward emotional peace, career stability, harmonious relationships, and spiritual growth.",
    "My mission is to provide practical and personalized solutions through the principles of astrology and Vastu Shastra. With a calm and compassionate approach, I strive to create a safe and welcoming space for every individual to reflect, heal, and transform.",
  ],
  image: "/img/about.png",
};

export const contactContent = {
  title: "Why should you reach out to Vastu Consultants?",
  paragraphs: [
    "Whether you're building a new home, renovating a space, or facing unexplained issues in your daily life—Vastu Consultants can help bring clarity and balance. Vastu Shastra isn't just about architecture; it's about creating harmony between your surroundings and your inner energy.",
    "A well-aligned space can boost health, attract prosperity, and bring peace of mind. Expert Vastu guidance ensures that every corner of your home or office supports your well-being and success. Don't leave your future to chance—consult a Vastu expert and unlock the full potential of your space.",
  ],
};

export const consultancyText =
  "Welcome to the universe of Astrology. Under the direction of Acharaya Madhu Ahuja Ji , an astrology service provider based in Gwalior. It is devoted to bring the dependable and well-demonstrated guiding, advice and answer for its clients in the most ideal way. Regardless of whether you are searching for Horoscope services, Matchmaking reason, Lucky Stone, Vastu Shastra, status of Rahu, Ketu and Shani in your fortune, panchang preparation, Numerology services or Kundli making services, Vastru Astro is one stop answer for all your needs.";

/** Fallback posts when Instagram API is not configured. */
export const instagramManualPosts: Array<{
  id: string;
  imageUrl: string;
  permalink: string;
  caption?: string;
  type?: "image" | "reel" | "video" | "carousel";
}> = [
  // ── REELS: paste your reel links from Instagram (Share → Copy link) ──
  // {
  //   id: "reel-1",
  //   type: "reel",
  //   permalink: "https://www.instagram.com/reel/YOUR_REEL_CODE/",
  //   imageUrl: "",
  //   caption: "Your reel caption",
  // },
  {
    id: "1",
    type: "image",
    imageUrl: "/img/poojan2.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Vastu poojan & spiritual ceremonies",
  },
  {
    id: "2",
    type: "image",
    imageUrl: "/img/poojan3.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Sacred rituals for positive energy",
  },
  {
    id: "3",
    type: "image",
    imageUrl: "/img/poojan5.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Navgrah puja & karma kand",
  },
  {
    id: "4",
    type: "image",
    imageUrl: "/img/poojan6.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Vastu consultations & remedies",
  },
  {
    id: "5",
    type: "image",
    imageUrl: "/img/poojan7.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Harmonizing spaces with Vastu Shastra",
  },
  {
    id: "6",
    type: "image",
    imageUrl: "/img/poojan8.jpg",
    permalink: "https://www.instagram.com/acharta_maddhuri_ahuja/",
    caption: "Astrology guidance by Acharaya Madhu Ahuja Ji",
  },
];
