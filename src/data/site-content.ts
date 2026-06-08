export const siteContent = {
  client: {
    projectName: "The Quiet Us",
    personA: "Ava",
    personB: "Noah",
    anniversaryLabel: "A story told in small, luminous moments",
  },
  meta: {
    title: "The Quiet Us | Premium Romantic Story",
    description:
      "A premium cinematic romantic website template built for personalized storytelling.",
  },
  assets: {
    characters: {
      personA: "/assets/characters/ava.svg",
      personB: "/assets/characters/noah.svg",
    },
    moments: {
      firstLight: "/assets/moments/first-light.svg",
      cityWalk: "/assets/moments/city-walk.svg",
      keepsake: "/assets/moments/keepsake.svg",
    },
    music: {
      primaryTrack: "/assets/music/placeholder-track.mp3",
      title: "Soft instrumental placeholder",
    },
  },
  hero: {
    eyebrow: "A private cinematic keepsake",
    title: "A love story that moves at the speed of a remembered glance.",
    body: "Built as a mobile-first interactive journey, this demo keeps every name, image, line, and soundtrack path ready for future personalization.",
    cta: "Begin the story",
  },
  storySections: [
    {
      id: "prologue",
      label: "Prologue",
      title: "Where the noise softened",
      body: "The city kept moving, but the day learned to pause around them. Nothing loud, nothing staged. Just a beginning that felt unusually clear.",
      image: "/assets/moments/first-light.svg",
    },
    {
      id: "chapter-one",
      label: "Chapter one",
      title: "A walk with no hurry",
      body: "Some routes become rituals. A turn past warm windows, a shared playlist, and the small confidence of choosing the long way home.",
      image: "/assets/moments/city-walk.svg",
    },
    {
      id: "keepsake",
      label: "Keepsake",
      title: "The details that stayed",
      body: "A saved note. A table by the window. A laugh arriving at the exact right second. The story is held in details, not declarations.",
      image: "/assets/moments/keepsake.svg",
    },
  ],
  characters: [
    {
      name: "Ava",
      role: "The calm spark",
      image: "/assets/characters/ava.svg",
      note: "Warm, observant, and impossible to hurry.",
    },
    {
      name: "Noah",
      role: "The steady signal",
      image: "/assets/characters/noah.svg",
      note: "Thoughtful, grounded, and quietly devoted.",
    },
  ],
  miniGame: {
    title: "A small promise",
    instruction: "Drag the keepsake into the light.",
    success: "Placed with care. Future versions can unlock a note, song, or hidden memory here.",
  },
  closing: {
    title: "Ready for a real couple",
    body: "Swap this single data file with client names, images, music, dates, messages, and memory chapters to shape a custom emotional arc.",
  },
} as const;

export type StorySection = (typeof siteContent.storySections)[number];
export type CharacterProfile = (typeof siteContent.characters)[number];
