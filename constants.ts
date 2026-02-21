const INSTAGRAM_URL = "https://www.instagram.com/zeusamit686?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
const WHATSAPP_NUMBER = "919816XXXXXX" // Replace with actual number
const PHONE_NUMBER = "+919816XXXXXX" // Replace with actual number

export const SOCIAL_LINKS = {
  instagram: INSTAGRAM_URL,
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  phone: `tel:${PHONE_NUMBER}`,
}

export const ACHIEVEMENTS = [
  {
    title: "Mr. Himachal 2K17",
    medal: "gold" as const,
    year: "2017",
    organization: "State Championship",
  },
  {
    title: "Mr. India 2K17",
    medal: "gold" as const,
    year: "2017",
    organization: "National Championship",
  },
  {
    title: "NPC Mr. Himachal 2022",
    medal: "silver" as const,
    year: "2022",
    organization: "NPC India",
  },
  {
    title: "Mr. Himachal IBBF 2K25",
    medal: "silver" as const,
    year: "2025",
    organization: "IBBF",
  },
  {
    title: "Mr. North India 2K25",
    medal: "bronze" as const,
    year: "2025",
    organization: "Regional Championship",
  },
]

export const SERVICES = [
  {
    title: "Personal Training",
    description: "One-on-one customized training programs designed by a champion bodybuilder to help you reach your peak potential.",
    icon: "dumbbell" as const,
  },
  {
    title: "Competition Prep",
    description: "Expert guidance for bodybuilding competitions including posing, nutrition, and peak week protocols from a multi-title winner.",
    icon: "trophy" as const,
  },
  {
    title: "Nutrition Planning",
    description: "Scientifically-backed meal plans and supplement protocols tailored for muscle building, fat loss, or competition prep.",
    icon: "apple" as const,
  },
  {
    title: "Group Fitness",
    description: "High-energy group classes at InfinityGym designed to push your limits and build a supportive fitness community.",
    icon: "users" as const,
  },
]
