import type { SolidIcon } from "@app/icon/icon.registry"
import { FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@app/shared/social"

export { FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL }

/** First Sunday of Advent 2026. Day 33 is 31 December. */
const START_YEAR = 2026
const START_MONTH_INDEX = 10
const START_DAY = 29
export const PILGRIMAGE_LENGTH = 33

export const PILGRIMAGE_RANGE = "29 November – 31 December 2026"
export const PILGRIMAGE_START_LABEL = "Sunday 29 November"

export const STORIES_EMAIL = "luca@revivescotland.co.uk"

/**
 * Paths are relative to assets/img.
 * Set either to null to hide that player. A story or a church is the same idea: add the file, then add a row.
 */
export const INTRO_AUDIO: string | null = null

/** Introduction film, assets/img/33-days/introduction.mp4 */
export const INTRO_VIDEO: string | null = "33-days/introduction.mp4"

export interface PilgrimageStory {
  name: string
  /** Written testimony. Null when the piece is only a picture or a film. */
  words: string | null
  /** Still, for example "33-days/stories/maria.jpg". */
  image: string | null
  /** Film, for example "33-days/stories/maria.mp4". */
  video: string | null
}

/** Pictures, written lines, and short films. Add one object per person, and leave unused fields null. */
export const STORIES: readonly PilgrimageStory[] = []

export interface PilgrimageChurch {
  day: number
  name: string
  place: string
  /** WGS84. Leave null until the pin can be placed. */
  lat: number | null
  lng: number | null
}

/** One Catholic church a day. Add a row when that day's church is known. */
export const CHURCHES: readonly PilgrimageChurch[] = []

export interface PilgrimageIntention {
  icon: SolidIcon
  title: string
  body: string
}

export const INTENTIONS: readonly PilgrimageIntention[] = [
  {
    icon: "heart",
    title: "Consecration to Mary",
    body: "To consecrate ourselves and Scotland to the Immaculate Heart of Mary, seeking her maternal protection and intercession."
  },
  {
    icon: "church",
    title: "Revival of the Catholic faith in Scotland",
    body: "To pray for a renewal of faith in our parishes, our young people and our families, that the Church may grow in holiness, hope and missionary spirit."
  },
  {
    icon: "users",
    title: "Unity in prayer",
    body: "One act of prayer throughout Scotland, bringing together people, parishes and communities, wherever they live."
  }
]

export interface PilgrimageStep {
  title: string
  body: string
}

export const DAILY_STEPS: readonly PilgrimageStep[] = [
  {
    title: "33 Days for Scotland — Day X",
    body: "Each film opens with the day of the pilgrimage, so anyone can pick it up and know where we are."
  },
  {
    title: "The church of the day",
    body: "A different Catholic church in Scotland. We say its name, and where in the country we are standing."
  },
  {
    title: "The Rosary and the consecration",
    body: "We pray the Rosary there, and the consecration prayers for that day."
  },
  {
    title: "Pray where you are",
    body: "Then it is over to you: pray your Rosary, and join that day’s consecration, wherever you live."
  },
  {
    title: "Our Lady, Queen of Scotland, pray for us.",
    body: "Every day ends with the same prayer."
  }
]

export type PilgrimagePhase = "upcoming" | "active" | "complete"

export interface PilgrimageStatus {
  phase: PilgrimagePhase
  day: number | null
  daysUntilStart: number
  count: number | null
  countLabel: string | null
  kicker: string
  headline: string
}

const londonDayUtc = ( date: Date ): number => {
  const parts = new Intl.DateTimeFormat ( "en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  } ).formatToParts ( date )

  const part = ( type: Intl.DateTimeFormatPartTypes ): number => {
    return Number ( parts.find ( item => item.type === type )?.value ?? "0" )
  }

  return Date.UTC ( part ( "year" ), part ( "month" ) - 1, part ( "day" ) )
}

export const pilgrimageStatus = ( now: Date = new Date ( ) ): PilgrimageStatus => {
  const start = Date.UTC ( START_YEAR, START_MONTH_INDEX, START_DAY )
  const index = Math.round ( ( londonDayUtc ( now ) - start ) / 86_400_000 )

  if ( index < 0 ) {
    const daysUntilStart = -index
    return {
      phase: "upcoming",
      day: null,
      daysUntilStart,
      count: daysUntilStart,
      countLabel: daysUntilStart === 1 ? "day to go" : "days to go",
      kicker: `Begins ${PILGRIMAGE_START_LABEL}`,
      headline: "Renew your consecration to Mary"
    }
  }

  if ( index < PILGRIMAGE_LENGTH ) {
    const day = index + 1
    return {
      phase: "active",
      day,
      daysUntilStart: 0,
      count: day,
      countLabel: `of ${PILGRIMAGE_LENGTH}`,
      kicker: "33 Days for Scotland",
      headline: "Pray with the church of the day"
    }
  }

  return {
    phase: "complete",
    day: null,
    daysUntilStart: 0,
    count: null,
    countLabel: null,
    kicker: "33 Days for Scotland",
    headline: "Our Lady, Queen of Scotland, pray for us."
  }
}
