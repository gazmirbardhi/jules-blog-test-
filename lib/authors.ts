export interface Author {
  id: string;
  slug: string;
  name: string;
  bio: string;
  longBio: string;
  avatar: string;
  expertise: string[];
  yearsExperience: number;
  credentials: string[];
  social: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}

const authors: Record<string, Author> = {
  "dj-guider": {
    id: "1",
    slug: "dj-guider",
    name: "DJ Guider",
    bio: "Founder of DJ Guider, specializing in tech house and gear reviews.",
    longBio: "I started DJing over a decade ago in small local clubs. My passion for understanding the technical side of the gear led me to create DJ Guider.\n\nOver the years, I've had the privilege of playing at major festivals and holding residencies at top-tier nightclubs. I've seen the industry transition from vinyl to CDJs, and now to standalone units and laptop setups.\n\nMy goal is to demystify the art of DJing for beginners while providing in-depth, technical reviews of the latest equipment for professionals.",
    avatar: "DG",
    expertise: ["Gear Reviews", "Tech House", "Mixing Techniques", "Software Mastery", "Crowd Reading", "Music Organization"],
    yearsExperience: 12,
    credentials: [
      "Former Resident at Club XYZ",
      "Certified Audio Engineer",
      "Pioneer DJ Certified Pro",
      "Over 500 Live Performances"
    ],
    social: {
      twitter: "https://twitter.com/djguider",
      website: "https://djguider.com"
    }
  },
  "alex-rivera": {
    id: "2",
    slug: "alex-rivera",
    name: "Alex Rivera",
    bio: "Open format specialist and turntablism expert.",
    longBio: "I'm a battle DJ turned open format club resident. I believe that true DJing lies in the art of the scratch and the ability to seamlessly blend any genre.\n\nI've competed in multiple DMC championships and spend my time hunting for rare breaks and acapellas. My tutorials focus heavily on manual beatmatching and creative transitions.\n\nWhen I'm not behind the decks, I'm producing my own edits and remixes to give my sets a unique edge.",
    avatar: "AR",
    expertise: ["Turntablism", "Open Format", "Hip Hop", "Scratching", "Serato DJ Pro", "Live Mashups"],
    yearsExperience: 8,
    credentials: [
      "DMC Regional Finalist",
      "Red Bull 3Style Competitor",
      "Radio Mixshow Host",
      "Professional Turntablist"
    ],
    social: {
      instagram: "https://instagram.com/alexriveradj"
    }
  }
};

export function getAuthor(slug: string): Author | null {
  return authors[slug] || null;
}

export function getAllAuthors(): Author[] {
  return Object.values(authors);
}

export function getAuthorByName(name: string): Author | null {
  const normalizedName = name.toLowerCase().trim();
  return Object.values(authors).find(
    (author) => author.name.toLowerCase() === normalizedName
  ) || null;
}
