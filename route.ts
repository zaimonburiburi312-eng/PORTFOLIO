import { NextResponse } from "next/server"

export async function GET() {
  // This could be fetched from a database in production
  const stats = {
    titlesWon: 5,
    yearsTraining: 8,
    athletesTrained: 500,
    gymLocation: "Sujanpur, Himachal Pradesh",
    gymName: "InfinityGym",
    achievements: [
      { title: "Mr. Himachal 2K17", medal: "gold", year: 2017 },
      { title: "Mr. India 2K17", medal: "gold", year: 2017 },
      { title: "NPC Mr. Himachal 2022", medal: "silver", year: 2022 },
      { title: "Mr. Himachal IBBF 2K25", medal: "silver", year: 2025 },
      { title: "Mr. North India 2K25", medal: "bronze", year: 2025 },
    ],
    socialLinks: {
      instagram: "https://www.instagram.com/zeusamit686",
    },
  }

  return NextResponse.json(stats)
}
