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

/** Still shown until the introduction film plays. assets/img/33-days/introduction-poster.jpg */
export const INTRO_POSTER = "33-days/introduction-poster.jpg"

/** Thank-you film for New Year's Day, the Solemnity of Mary. assets/img/33-days/new-year.mp4 */
export const NEW_YEAR_VIDEO = "33-days/new-year.mp4"

/** Still shown until the thank-you film plays. assets/img/33-days/new-year.jpg */
export const NEW_YEAR_POSTER = "33-days/new-year.jpg"

/** St Louis de Montfort's Act of Consecration, prayed on Consecration Day after day 33. */
export const ACT_OF_CONSECRATION_URL = "https://www.catholiccompany.com/pages/act-of-consecration-prayer-st-louis-de-montfort"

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
export const CHURCHES: readonly PilgrimageChurch[] = [
  {
    day: 1,
    name: "St Andrew's Cathedral",
    place: "St Andrews, Fife",
    lat: 56.3399,
    lng: -2.7874
  },
  {
    day: 2,
    name: "St Andrew of the Valley",
    place: "Rome, Italy",
    lat: 41.8966,
    lng: 12.4744
  },
  {
    day: 3,
    name: "St Joseph's Catholic Church",
    place: "Woodside, Aberdeen",
    lat: 57.1688,
    lng: -2.1229
  },
  {
    day: 4,
    name: "St Columba's",
    place: "Newington, Edinburgh",
    lat: 55.9366,
    lng: -3.1789
  },
  {
    day: 5,
    name: "Immaculate Conception",
    place: "Stonehaven",
    lat: 56.9619,
    lng: -2.2077
  },
  {
    day: 6,
    name: "St Peter's Catholic Church",
    place: "Aberdeen",
    lat: 57.1489,
    lng: -2.0923
  },
  {
    day: 7,
    name: "St Thomas' Church",
    place: "Keith",
    lat: 57.5387,
    lng: -2.9541
  },
  {
    day: 8,
    name: "St Patrick's Church",
    place: "Edinburgh",
    lat: 55.9497,
    lng: -3.1845
  },
  {
    day: 9,
    name: "St Andrew's Cathedral",
    place: "Glasgow",
    lat: 55.8555,
    lng: -4.2529
  },
  {
    day: 10,
    name: "Carfin Grotto",
    place: "Carfin, North Lanarkshire",
    lat: 55.8055,
    lng: -3.9555
  },
  {
    day: 11,
    name: "St Mary's Monastery",
    place: "Kinnoull, Perth",
    lat: 56.3948,
    lng: -3.4098
  },
  {
    day: 12,
    name: "St Mirin's Cathedral",
    place: "Paisley",
    lat: 55.8475,
    lng: -4.4166
  },
  {
    day: 13,
    name: "Erdington Abbey",
    place: "Birmingham",
    lat: 52.5284,
    lng: -1.8362
  },
  {
    day: 14,
    name: "St Margaret's Church",
    place: "Stirling",
    lat: 56.1316,
    lng: -3.9597
  },
  {
    day: 15,
    name: "St Albert's Chaplaincy",
    place: "Edinburgh",
    lat: 55.9433,
    lng: -3.1904
  },
  {
    day: 16,
    name: "The Immaculate Conception",
    place: "Jedburgh",
    lat: 55.4819,
    lng: -2.5510
  },
  {
    day: 17,
    name: "St Peter's",
    place: "Partick, Glasgow",
    lat: 55.8725,
    lng: -4.3016
  },
  {
    day: 18,
    name: "St Andrew's Catholic Church",
    place: "Bearsden",
    lat: 55.9202,
    lng: -4.3319
  },
  {
    day: 19,
    name: "St Joseph's Catholic Church",
    place: "Kilmarnock",
    lat: 55.6134,
    lng: -4.4970
  },
  {
    day: 20,
    name: "St Columba's RC Church",
    place: "Cupar, Fife",
    lat: 56.3165,
    lng: -3.0161
  },
  {
    day: 21,
    name: "Glasgow University Catholic Chaplaincy",
    place: "Glasgow",
    lat: 55.8743,
    lng: -4.2865
  },
  {
    day: 22,
    name: "St Mary's Cathedral",
    place: "Aberdeen",
    lat: 57.1454,
    lng: -2.1064
  },
  {
    day: 23,
    name: "St Cuthbert's Church",
    place: "Monkton, Ayrshire",
    lat: 55.5153,
    lng: -4.6020
  },
  {
    day: 24,
    name: "The Immaculate Conception",
    place: "Inverurie",
    lat: 57.2897,
    lng: -2.3868
  },
  {
    day: 25,
    name: "St Margaret and the Sacred Heart",
    place: "Lerwick, Shetland",
    lat: 60.1555,
    lng: -1.1491
  },
  {
    day: 26,
    name: "Greyfriars Convent",
    place: "Elgin",
    lat: 57.6477,
    lng: -3.3094
  },
  {
    day: 27,
    name: "Bishop Hugh's House Chapel",
    place: "Aberdeen",
    lat: 57.1691,
    lng: -2.1021
  },
  {
    day: 28,
    name: "Our Lady and St Andrew's Catholic Church",
    place: "Galashiels",
    lat: 55.6177,
    lng: -2.8069
  },
  {
    day: 29,
    name: "St Mary's Catholic Church",
    place: "Stirling",
    lat: 56.1235,
    lng: -3.9424
  },
  {
    day: 30,
    name: "St Aloysius' Church",
    place: "Garnethill, Glasgow",
    lat: 55.8665,
    lng: -4.2618
  },
  {
    day: 31,
    name: "St Augustine's Church",
    place: "Coatbridge",
    lat: 55.8589,
    lng: -4.0364
  },
  {
    day: 32,
    name: "St Vincent de Paul Church",
    place: "Tain",
    lat: 57.8052,
    lng: -4.0604
  },
  {
    day: 33,
    name: "Pluscarden Abbey",
    place: "Pluscarden, Moray",
    lat: 57.6003,
    lng: -3.4372
  }
]

export interface DayFilm {
  day: number
  title: string
  place: string
  note: string
  /** Still under assets/img, for example "33-days/day-1.jpg". */
  poster: string
  /** Local film under assets/img, for example "33-days/day-1.mp4". Omit when the film is only on Facebook. */
  video?: string
  /** The film on Facebook or Instagram. Omit until the post is up. */
  url?: string
}

/** A film for a day that has been posted. Add a row when that day's film is up. */
export const DAY_FILMS: readonly DayFilm[] = [
  {
    day: 1,
    title: "St Andrew's Cathedral",
    place: "St Andrews, Fife",
    note: "We begin at the ruins, once the heart of the medieval Scottish Church. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-1.jpg",
    video: "33-days/day-1.mp4",
    url: "https://www.facebook.com/reel/2193254894598376/"
  },
  {
    day: 2,
    title: "St Andrew of the Valley",
    place: "Rome, Italy",
    note: "Today we pray at St Andrew of the Valley in Rome. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-2.jpg",
    video: "33-days/day-2.mp4"
  },
  {
    day: 3,
    title: "St Joseph's Catholic Church",
    place: "Woodside, Aberdeen",
    note: "Today we pray at St Joseph's in Woodside, Aberdeen. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-3.jpg",
    video: "33-days/day-3.mp4"
  },
  {
    day: 4,
    title: "St Columba's",
    place: "Newington, Edinburgh",
    note: "Today we pray at St Columba's in Newington, Edinburgh. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-4.jpg",
    video: "33-days/day-4.mp4"
  },
  {
    day: 5,
    title: "Immaculate Conception",
    place: "Stonehaven",
    note: "Today we pray at the Immaculate Conception in Stonehaven. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-5.jpg",
    video: "33-days/day-5.mp4"
  },
  {
    day: 6,
    title: "St Peter's Catholic Church",
    place: "Aberdeen",
    note: "Today we pray at St Peter's in Aberdeen. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-6.jpg",
    video: "33-days/day-6.mp4"
  },
  {
    day: 7,
    title: "St Thomas' Church",
    place: "Keith",
    note: "Today we pray at St Thomas' in Keith. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-7.jpg",
    video: "33-days/day-7.mp4"
  },
  {
    day: 8,
    title: "St Patrick's Church",
    place: "Edinburgh",
    note: "Today we pray at St Patrick's in Edinburgh. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-8.jpg",
    video: "33-days/day-8.mp4"
  },
  {
    day: 9,
    title: "St Andrew's Cathedral",
    place: "Glasgow",
    note: "Today we pray at St Andrew's Cathedral in Glasgow. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-9.jpg",
    video: "33-days/day-9.mp4"
  },
  {
    day: 10,
    title: "Carfin Grotto",
    place: "Carfin, North Lanarkshire",
    note: "Today we pray at the Carfin Grotto in North Lanarkshire. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-10.jpg",
    video: "33-days/day-10.mp4"
  },
  {
    day: 11,
    title: "St Mary's Monastery",
    place: "Kinnoull, Perth",
    note: "Today we pray at St Mary's Monastery in Kinnoull, Perth. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-11.jpg",
    video: "33-days/day-11.mp4"
  },
  {
    day: 12,
    title: "St Mirin's Cathedral",
    place: "Paisley",
    note: "Today we pray at St Mirin's Cathedral in Paisley. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-12.jpg",
    video: "33-days/day-12.mp4"
  },
  {
    day: 13,
    title: "Erdington Abbey",
    place: "Birmingham",
    note: "Today we pray at Erdington Abbey in Birmingham. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-13.jpg",
    video: "33-days/day-13.mp4"
  },
  {
    day: 14,
    title: "St Margaret's Church",
    place: "Stirling",
    note: "Today we pray at St Margaret's Church in Stirling. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-14.jpg",
    video: "33-days/day-14.mp4"
  },
  {
    day: 15,
    title: "St Albert's Chaplaincy",
    place: "Edinburgh",
    note: "Today we pray at St Albert's Chaplaincy in Edinburgh. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-15.jpg",
    video: "33-days/day-15.mp4"
  },
  {
    day: 16,
    title: "The Immaculate Conception",
    place: "Jedburgh",
    note: "Today we pray at the Immaculate Conception in Jedburgh. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-16.jpg",
    video: "33-days/day-16.mp4"
  },
  {
    day: 17,
    title: "St Peter's, Partick",
    place: "Glasgow",
    note: "Today we pray at St Peter's in Partick, Glasgow. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-17.jpg",
    video: "33-days/day-17.mp4"
  },
  {
    day: 18,
    title: "St Andrew's Catholic Church",
    place: "Bearsden",
    note: "Today we pray at St Andrew's Catholic Church in Bearsden. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-18.jpg",
    video: "33-days/day-18.mp4"
  },
  {
    day: 19,
    title: "St Joseph's Catholic Church",
    place: "Kilmarnock",
    note: "Today we pray at St Joseph's Catholic Church in Kilmarnock. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-19.jpg",
    video: "33-days/day-19.mp4"
  },
  {
    day: 20,
    title: "St Columba's RC Church",
    place: "Cupar, Fife",
    note: "Today we pray at St Columba's in Cupar, Fife. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-20.jpg",
    video: "33-days/day-20.mp4"
  },
  {
    day: 21,
    title: "Glasgow University Chaplaincy",
    place: "Glasgow",
    note: "Today we pray at the Glasgow University Catholic Chaplaincy. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-21.jpg",
    video: "33-days/day-21.mp4"
  },
  {
    day: 22,
    title: "St Mary's Cathedral",
    place: "Aberdeen",
    note: "Today we pray at St Mary's Cathedral in Aberdeen. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-22.jpg",
    video: "33-days/day-22.mp4"
  },
  {
    day: 23,
    title: "St Cuthbert's Church",
    place: "Monkton, Ayrshire",
    note: "Today we pray at St Cuthbert's in Monkton, Ayrshire, where tradition says Our Lady and St Andrew appeared to William Wallace. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-23.jpg",
    video: "33-days/day-23.mp4"
  },
  {
    day: 24,
    title: "The Immaculate Conception",
    place: "Inverurie",
    note: "Today we pray at the Immaculate Conception in Inverurie. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-24.jpg",
    video: "33-days/day-24.mp4"
  },
  {
    day: 25,
    title: "St Margaret and the Sacred Heart",
    place: "Lerwick, Shetland",
    note: "Today we pray at St Margaret and the Sacred Heart in Lerwick, Shetland. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-25.jpg",
    video: "33-days/day-25.mp4"
  },
  {
    day: 26,
    title: "Greyfriars Convent",
    place: "Elgin",
    note: "Today we pray at Greyfriars Convent in Elgin. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-26.jpg",
    video: "33-days/day-26.mp4"
  },
  {
    day: 27,
    title: "Bishop Hugh's House Chapel",
    place: "Aberdeen",
    note: "Today we pray at Bishop Hugh's house chapel in Aberdeen. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-27.jpg",
    video: "33-days/day-27.mp4"
  },
  {
    day: 28,
    title: "Our Lady and St Andrew's Catholic Church",
    place: "Galashiels",
    note: "Today we pray at Our Lady and St Andrew's in Galashiels. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-28.jpg",
    video: "33-days/day-28.mp4"
  },
  {
    day: 29,
    title: "St Mary's Catholic Church",
    place: "Stirling",
    note: "Today we pray at St Mary's Catholic Church in Stirling. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-29.jpg",
    video: "33-days/day-29.mp4"
  },
  {
    day: 30,
    title: "St Aloysius' Church",
    place: "Garnethill, Glasgow",
    note: "Today we pray at St Aloysius' in Garnethill, Glasgow, home to the Jesuits. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-30.jpg",
    video: "33-days/day-30.mp4"
  },
  {
    day: 31,
    title: "St Augustine's Church",
    place: "Coatbridge",
    note: "Today we pray at St Augustine's Church in Coatbridge. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-31.jpg",
    video: "33-days/day-31.mp4"
  },
  {
    day: 32,
    title: "St Vincent de Paul Church",
    place: "Tain",
    note: "Today we pray at St Vincent de Paul Church in Tain. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-32.jpg",
    video: "33-days/day-32.mp4"
  },
  {
    day: 33,
    title: "Pluscarden Abbey",
    place: "Pluscarden, Moray",
    note: "Today we pray at Pluscarden Abbey in Moray, a fitting place to end our thirty-three day journey. Watch the film, consecrate yourself, and pray the Rosary wherever you are.",
    poster: "33-days/day-33.jpg",
    video: "33-days/day-33.mp4"
  }
]

export interface DayPrayers {
  day: number
  /** The line from the post, for example "Begin your consecration to Mary today." */
  invitation: string
  /** The prayers for that day. */
  url: string
  label: string
  /** A simpler version of the same day, when one has been offered. */
  alternateLabel: string | null
  alternateUrl: string | null
  /** Graphic under assets/img. Null when that day has no picture. */
  image: string | null
  imageAlt: string | null
}

/**
 * The prayers for a day that has been posted. Add a row for every day, with both links for that day:
 * the Catholic Company "total-consecration-day-N" page and the 33 Days to Morning Glory "day-N" article.
 * Check both links match the day number before each daily upload.
 */
export const DAY_PRAYERS: readonly DayPrayers[] = [
  {
    day: 1,
    invitation: "Begin your consecration to Mary today.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-one",
    label: "Prayers",
    alternateLabel: "33 Days to Morning Glory",
    alternateUrl: "https://thedivinemercy.org/articles/33-days-morning-glory-day-1",
    image: "33-days/prayers-day-1.jpg",
    imageAlt: "Our Lady at prayer, for the 33 day consecration beginning today"
  },
  {
    day: 7,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-seven",
    label: "Prayers",
    alternateLabel: "33 Days to Morning Glory",
    alternateUrl: "https://thedivinemercy.org/articles/33-days-morning-glory-day-7",
    image: null,
    imageAlt: null
  },
  {
    day: 8,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-eight",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 9,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-nine",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 10,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-ten",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 11,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-eleven",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 12,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twelve",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 13,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-thirteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 14,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-fourteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 15,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-fifteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 16,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-sixteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 17,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-seventeen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 18,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-eighteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 19,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-nineteen",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 20,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 21,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-one",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 22,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-two",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 23,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-three",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 24,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-four",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 25,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-five",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 26,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-six",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 27,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-seven",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 28,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-eight",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 29,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-twenty-nine",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 30,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-thirty",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 31,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-thirty-one",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 32,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-thirty-two",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  },
  {
    day: 33,
    invitation: "Pray today's consecration prayers with us.",
    url: "https://www.catholiccompany.com/pages/total-consecration-day-thirty-three",
    label: "Prayers",
    alternateLabel: null,
    alternateUrl: null,
    image: null,
    imageAlt: null
  }
]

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
