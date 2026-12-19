export interface SeedUser {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface SeedPost {
  id: string;
  author: string;
  initials: string;
  color: string;
  time: string;
  audience: string;
  text: string;
  likes: number;
  comments: number;
  shares: number;
  image?: string;
}

export const SEED_USERS: SeedUser[] = [
  { id: "me", name: "Christpor Rin", initials: "CR", color: "#0866FF" },
  { id: "mina", name: "Mina Sophea", initials: "MS", color: "#7C3AED" },
  { id: "dara", name: "Dara Patry", initials: "DP", color: "#059669" },
  { id: "narin", name: "Phin Narin", initials: "PN", color: "#DC2626" },
  { id: "sophea", name: "Sophea Chan", initials: "SC", color: "#D97706" }
];

export const SEED_POSTS: SeedPost[] = [
  {
    id: "post-1",
    author: "Mina Sophea",
    initials: "MS",
    color: "#7C3AED",
    time: "2h",
    audience: "Public",
    text: "A quiet morning by the river in Phnom Penh. Taking a moment to appreciate the small things before the week begins.",
    likes: 128,
    comments: 14,
    shares: 3,
    image: "/assets/images/feed/river-morning.svg"
  },
  {
    id: "post-2",
    author: "Dara Patry",
    initials: "DP",
    color: "#059669",
    time: "5h",
    audience: "Friends",
    text: "Finished a new sketchbook page today. Practicing simple line work and lettering — progress feels slow but steady.",
    likes: 86,
    comments: 9,
    shares: 1
  }
];

export const TRENDING = [
  "Design systems in Cambodia",
  "Weekend in Phnom Penh",
  "Khmer typography"
];
