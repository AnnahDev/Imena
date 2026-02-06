export type TemplateCategory =
  | "birthday"
  | "valentine"
  | "tuesday-gathering"
  | "saturday-gathering"
  | "commemoration"

export interface Template {
  id: string
  name: string
  category: TemplateCategory
  description: string
  style: "classic" | "modern" | "elegant" | "minimal" | "solemn" | "warm" | "regal" | "festive" | "garden"
  colors: {
    bg: string
    accent: string
    text: string
    border: string
    headerBg: string
    headerText: string
    secondaryAccent: string
    surfaceTint: string
  }
  icon: string
  backgroundImage: string
}

export interface InvitationData {
  templateId: string
  title: string
  subtitle: string
  date: string
  time: string
  location: string
  agenda: string
  organizer: string
  rsvpContact: string
  additionalNote: string
}

export const templates: Template[] = [
  // --- Birthday ---
  {
    id: "birthday-golden",
    name: "Golden Celebration",
    category: "birthday",
    description: "Rich golden tones with ornate borders for a luxurious birthday feel.",
    style: "regal",
    colors: {
      bg: "#FFFDF5",
      accent: "#B8860B",
      text: "#3E2C14",
      border: "#DAA520",
      headerBg: "#1C1510",
      headerText: "#F5E6C8",
      secondaryAccent: "#D4A84B",
      surfaceTint: "#FBF3E0",
    },
    icon: "cake",
    backgroundImage: "/images/bg-birthday-regal.jpg",
  },
  {
    id: "birthday-confetti",
    name: "Confetti Party",
    category: "birthday",
    description: "A vibrant, fun design with colorful accents and playful energy.",
    style: "festive",
    colors: {
      bg: "#FFFEFA",
      accent: "#E85D26",
      text: "#2D1B0E",
      border: "#F4A261",
      headerBg: "#E85D26",
      headerText: "#FFFFFF",
      secondaryAccent: "#2A9D8F",
      surfaceTint: "#FFF3EC",
    },
    icon: "sparkles",
    backgroundImage: "/images/bg-birthday-festive.jpg",
  },
  {
    id: "birthday-garden",
    name: "Garden Party",
    category: "birthday",
    description: "Soft botanical greens with floral elegance for an outdoor celebration vibe.",
    style: "garden",
    colors: {
      bg: "#F8FBF5",
      accent: "#4A7C59",
      text: "#1A2E1A",
      border: "#A8C9A0",
      headerBg: "#2F5233",
      headerText: "#F0F7EC",
      secondaryAccent: "#7BAE7F",
      surfaceTint: "#EEF6E8",
    },
    icon: "cake",
    backgroundImage: "/images/bg-birthday-garden.jpg",
  },
  // --- Valentine ---
  {
    id: "valentine-romance",
    name: "Romantic Evening",
    category: "valentine",
    description: "Deep crimson tones with elegant serif typography for a romantic affair.",
    style: "elegant",
    colors: {
      bg: "#FFF8F8",
      accent: "#9B1B30",
      text: "#3D0C15",
      border: "#E8A0AC",
      headerBg: "#9B1B30",
      headerText: "#FFF0F3",
      secondaryAccent: "#D4556B",
      surfaceTint: "#FDF0F2",
    },
    icon: "heart",
    backgroundImage: "/images/bg-valentine-elegant.jpg",
  },
  {
    id: "valentine-blush",
    name: "Blush & Bloom",
    category: "valentine",
    description: "Soft blush pinks with delicate styling for a tender Valentine's gathering.",
    style: "warm",
    colors: {
      bg: "#FDF5F7",
      accent: "#C2658A",
      text: "#3D1F2E",
      border: "#E8BDC8",
      headerBg: "#F7E4EB",
      headerText: "#6B2D4A",
      secondaryAccent: "#D98FA8",
      surfaceTint: "#FAEEF2",
    },
    icon: "heart",
    backgroundImage: "/images/bg-valentine-warm.jpg",
  },
  // --- Tuesday Gathering ---
  {
    id: "tuesday-formal",
    name: "Tuesday Meeting",
    category: "tuesday-gathering",
    description: "A clean, professional design for the weekly Imena family meeting.",
    style: "modern",
    colors: {
      bg: "#F5F9F5",
      accent: "#2D6A4F",
      text: "#1B3A2A",
      border: "#95D5B2",
      headerBg: "#1B4332",
      headerText: "#D8F3DC",
      secondaryAccent: "#40916C",
      surfaceTint: "#EDF5ED",
    },
    icon: "users",
    backgroundImage: "/images/bg-gathering-modern.jpg",
  },
  {
    id: "tuesday-warm",
    name: "Family Tuesday",
    category: "tuesday-gathering",
    description: "A warmer, inviting design with earthy tones for family discussions.",
    style: "warm",
    colors: {
      bg: "#FBF8F3",
      accent: "#8B6914",
      text: "#2E2312",
      border: "#D4B896",
      headerBg: "#3D2E15",
      headerText: "#F5E6C8",
      secondaryAccent: "#B8963E",
      surfaceTint: "#F5EFDF",
    },
    icon: "users",
    backgroundImage: "/images/bg-gathering-modern.jpg",
  },
  // --- Saturday Gathering ---
  {
    id: "saturday-active",
    name: "Saturday Activities",
    category: "saturday-gathering",
    description: "An energetic, structured design for Wihogora Saturday work sessions.",
    style: "modern",
    colors: {
      bg: "#F4F7FB",
      accent: "#1E3A5F",
      text: "#0F1E30",
      border: "#91B4D8",
      headerBg: "#1E3A5F",
      headerText: "#E0EBF5",
      secondaryAccent: "#3B6FA0",
      surfaceTint: "#E8EFF8",
    },
    icon: "calendar",
    backgroundImage: "/images/bg-gathering-classic.jpg",
  },
  {
    id: "saturday-community",
    name: "Community Saturday",
    category: "saturday-gathering",
    description: "A warm community-style invitation for Saturday family events.",
    style: "classic",
    colors: {
      bg: "#FAF6F1",
      accent: "#7C4D2A",
      text: "#2E1A0D",
      border: "#C9A882",
      headerBg: "#4A2C15",
      headerText: "#F5E6CF",
      secondaryAccent: "#A06B3C",
      surfaceTint: "#F0E6D6",
    },
    icon: "calendar",
  },
  // --- Commemoration ---
  {
    id: "commemoration-kwibuka",
    name: "Kwibuka - We Remember",
    category: "commemoration",
    description: "A solemn, dignified design honoring the memory of the 1994 Genocide against the Tutsi in Rwanda.",
    style: "solemn",
    colors: {
      bg: "#F7F7F7",
      accent: "#1A1A2E",
      text: "#111111",
      border: "#A0A0A0",
      headerBg: "#111111",
      headerText: "#E8E8E8",
      secondaryAccent: "#444444",
      surfaceTint: "#EEEEEE",
    },
    icon: "flame",
  },
  {
    id: "commemoration-unity",
    name: "Kwibuka - Unite & Renew",
    category: "commemoration",
    description: "A design centered on hope and unity, with muted tones and a gentle flame motif.",
    style: "minimal",
    colors: {
      bg: "#F5F5F0",
      accent: "#2C3E50",
      text: "#1C1C1C",
      border: "#B0B0A8",
      headerBg: "#2C3E50",
      headerText: "#ECF0F1",
      secondaryAccent: "#5D6D7E",
      surfaceTint: "#E8E8E0",
    },
    icon: "flame",
  },
]

export const categoryLabels: Record<TemplateCategory, string> = {
  birthday: "Birthday",
  valentine: "Valentine's Day",
  "tuesday-gathering": "Tuesday Gathering",
  "saturday-gathering": "Saturday Gathering",
  commemoration: "Commemoration",
}

export const categoryDescriptions: Record<TemplateCategory, string> = {
  birthday: "Celebrate birthdays with joy and warmth",
  valentine: "Share love and appreciation",
  "tuesday-gathering": "Organize regular Tuesday family meetings",
  "saturday-gathering": "Plan Saturday activities and work sessions",
  commemoration: "Commemorate the 1994 Genocide against the Tutsi in Rwanda",
}

export function getDefaultData(template: Template): InvitationData {
  const defaults: Record<TemplateCategory, Partial<InvitationData>> = {
    birthday: {
      title: "Birthday Celebration",
      subtitle: "You are warmly invited to celebrate with us",
      time: "14:00",
      additionalNote: "Please join us for cake and festivities!",
    },
    valentine: {
      title: "Valentine's Day Celebration",
      subtitle: "An evening of love and togetherness",
      time: "18:00",
      additionalNote: "Come celebrate love within our family!",
    },
    "tuesday-gathering": {
      title: "Tuesday Family Gathering",
      subtitle: "Imena Family Weekly Meeting",
      time: "17:00",
      additionalNote: "All family members are encouraged to attend.",
    },
    "saturday-gathering": {
      title: "Saturday Activities",
      subtitle: "Wihogora Sub-family Gathering",
      time: "09:00",
      additionalNote: "Please come prepared for the planned activities.",
    },
    commemoration: {
      title: "Kwibuka - We Remember",
      subtitle: "Commemoration of the 1994 Genocide against the Tutsi in Rwanda",
      time: "10:00",
      additionalNote: "Remember. Unite. Renew.",
    },
  }

  const categoryDefaults = defaults[template.category]

  return {
    templateId: template.id,
    title: categoryDefaults.title || "Event Title",
    subtitle: categoryDefaults.subtitle || "Event Subtitle",
    date: "",
    time: categoryDefaults.time || "10:00",
    location: "",
    agenda: "",
    organizer: "Imena Family",
    rsvpContact: "",
    additionalNote: categoryDefaults.additionalNote || "",
  }
}
