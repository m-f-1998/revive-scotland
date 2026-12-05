import { DOCUMENT } from "@angular/common"
import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, OnDestroy, OnInit, signal, viewChild, WritableSignal } from "@angular/core"
import { Meta, Title } from "@angular/platform-browser"
import { IconComponent } from "@app/icon/icon.component"
import type { SolidIcon } from "@app/icon/icon.registry"
import { FooterComponent } from "../components/footer/footer.component"
import { NavbarComponent } from "../components/navbar/navbar.component"
import {
  CHURCHES,
  DAILY_STEPS,
  DAY_FILMS,
  DAY_PRAYERS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  INTENTIONS,
  INTRO_POSTER,
  INTRO_VIDEO,
  PILGRIMAGE_RANGE,
  pilgrimageStatus,
  STORIES,
  STORIES_EMAIL,
  type DayFilm
} from "./pilgrimage"
import { projectOnScotland, SCOTLAND_HEIGHT, SCOTLAND_OUTLINE, SCOTLAND_WIDTH } from "./scotland-outline"
import { EUROPE_HEIGHT, EUROPE_LAND, EUROPE_WIDTH, isInScotland, projectOnEurope, SCOTLAND_ON_EUROPE } from "./europe-outline"

interface OpenFilm {
  id: string
  kicker: string
  title: string
  place: string | null
  poster: string | null
  video: string | null
}

const PAGE_TITLE = "33 Days of Prayer for Scotland · Revive Scotland"
const PAGE_DESCRIPTION = "Join Revive Scotland for 33 days of the Rosary this Advent. A different Catholic church in Scotland each day, and a consecration to Mary for the renewal of the faith."

interface Contribution {
  icon: SolidIcon
  title: string
  body: string
  mailto: string
}

const contributionMailto = ( kind: string ): string => {
  const subject = encodeURIComponent ( `33 Days for Scotland — ${kind}` )
  return `mailto:${STORIES_EMAIL}?subject=${subject}`
}

@Component ( {
  selector: "app-thirty-three-days",
  imports: [ NavbarComponent, FooterComponent, IconComponent ],
  templateUrl: "./thirty-three-days.component.html",
  styles: `
    .map-arrow {
      transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "(document:keydown.escape)": "closeOnEscape()"
  }
} )
export class ThirtyThreeDaysComponent implements OnInit, OnDestroy {
  public readonly status = pilgrimageStatus ( )
  public readonly intentions = INTENTIONS
  public readonly steps = DAILY_STEPS
  public readonly stories = STORIES
  public readonly churches = CHURCHES
  public readonly pins = CHURCHES.flatMap ( church => {
    if ( church.lat === null || church.lng === null ) return []
    const overseas = !isInScotland ( church.lat, church.lng )
    const point = overseas ? projectOnEurope ( church.lat, church.lng ) : projectOnScotland ( church.lat, church.lng )
    return [ { ...church, ...point, overseas } ]
  } )
  public readonly scotlandPins = this.pins.filter ( pin => !pin.overseas )
  public readonly overseasPins = this.pins.filter ( pin => pin.overseas )
  public readonly scotlandOutline = SCOTLAND_OUTLINE
  public readonly scotlandWidth = SCOTLAND_WIDTH
  public readonly scotlandHeight = SCOTLAND_HEIGHT
  public readonly europeLand = EUROPE_LAND
  public readonly europeWidth = EUROPE_WIDTH
  public readonly europeHeight = EUROPE_HEIGHT
  public readonly scotlandOnEurope = SCOTLAND_ON_EUROPE
  public readonly introVideo = INTRO_VIDEO
  public readonly introPoster = INTRO_POSTER
  public readonly arrowDay: WritableSignal<number | null> = signal ( this.startingDay ( ) )
  public readonly arrowLift: WritableSignal<number> = signal ( 40 )
  public readonly filmModal: WritableSignal<"intro" | number | null> = signal ( null )
  public readonly playing: WritableSignal<string | null> = signal ( null )
  public readonly facebookUrl = FACEBOOK_URL
  public readonly instagramUrl = INSTAGRAM_URL
  public readonly range = PILGRIMAGE_RANGE
  public readonly contributions: readonly Contribution[] = [
    {
      icon: "quote-left",
      title: "A few words",
      body: "Write what the consecration has meant. A few lines is enough.",
      mailto: contributionMailto ( "a few words" )
    },
    {
      icon: "camera",
      title: "A photograph",
      body: "A still from the day you prayed, or from the church you love.",
      mailto: contributionMailto ( "a photograph" )
    },
    {
      icon: "video",
      title: "A short film",
      body: "Speak it, if you would rather. Keep it under a minute.",
      mailto: contributionMailto ( "a short film" )
    }
  ]
  public readonly copied: WritableSignal<boolean> = signal ( false )

  public readonly bannerPrayers = DAY_PRAYERS.find ( prayers => prayers.day === this.status.day && prayers.image ) ?? null
  public readonly todayPrayers = DAY_PRAYERS.find ( prayers => prayers.day === this.status.day ) ?? null
  public readonly cardSrc = "/api/img/33-days/consecration-card.jpg?w=720&f=webp"
  public readonly cardSrcset = [ 360, 720 ]
    .map ( width => `/api/img/33-days/consecration-card.jpg?w=${width}&f=webp ${width}w` )
    .join ( ", " )
  public readonly prayerSrc = "/api/img/33-days/revive-beach.jpg?w=1600&f=webp"
  public readonly prayerSrcset = [ 640, 1024, 1920 ]
    .map ( width => `/api/img/33-days/revive-beach.jpg?w=${width}&f=webp ${width}w` )
    .join ( ", " )
  public readonly ladySrc = "/api/img/33-days/our-lady-of-aberdeen.jpg?w=640&f=webp"
  public readonly ladySrcset = [ 320, 640 ]
    .map ( width => `/api/img/33-days/our-lady-of-aberdeen.jpg?w=${width}&f=webp ${width}w` )
    .join ( ", " )

  private copyTimer: ReturnType<typeof setTimeout> | null = null
  private arrowTimer: ReturnType<typeof setTimeout> | null = null
  private previousTitle = ""
  private previousDescription: string | null = null
  private readonly title = inject ( Title )
  private readonly meta = inject ( Meta )
  private readonly document = inject ( DOCUMENT )
  private readonly churchList = viewChild<ElementRef<HTMLElement>> ( "churchList" )

  public constructor ( ) {
    // Open the church list at the bottom, where the latest day is.
    afterNextRender ( ( ) => {
      const list = this.churchList ( )?.nativeElement
      if ( list ) list.scrollTop = list.scrollHeight
    } )
  }

  public ngOnInit ( ): void {
    this.previousTitle = this.title.getTitle ( )
    this.previousDescription = this.meta.getTag ( "name='description'" )?.content ?? null
    this.title.setTitle ( PAGE_TITLE )
    this.meta.updateTag ( { name: "description", content: PAGE_DESCRIPTION } )
    this.arrowTimer = setTimeout ( ( ) => this.arrowLift.set ( 0 ), 80 )
  }

  public ngOnDestroy ( ): void {
    if ( this.copyTimer !== null ) clearTimeout ( this.copyTimer )
    if ( this.arrowTimer !== null ) clearTimeout ( this.arrowTimer )
    this.lockPage ( false )
    if ( this.previousTitle ) this.title.setTitle ( this.previousTitle )
    if ( this.previousDescription ) {
      this.meta.updateTag ( { name: "description", content: this.previousDescription } )
    }
  }

  public closeOnEscape ( ): void {
    if ( this.filmModal ( ) !== null ) this.closeFilm ( )
  }

  public chooseIntro ( ): void {
    this.playing.set ( null )
    this.filmModal.set ( "intro" )
    this.lockPage ( true )
  }

  public chooseChurch ( day: number ): void {
    this.arrowDay.set ( day )
    const film = this.filmFor ( day )
    if ( !film?.video && !film?.poster ) return
    this.playing.set ( null )
    this.filmModal.set ( day )
    this.lockPage ( true )
  }

  public closeFilm ( ): void {
    this.filmModal.set ( null )
    this.playing.set ( null )
    this.lockPage ( false )
  }

  public activeFilm ( ): OpenFilm | null {
    const which = this.filmModal ( )
    if ( which === null ) return null
    if ( which === "intro" ) {
      return {
        id: "intro",
        kicker: "Introduction",
        title: "Introduction",
        place: null,
        poster: this.introPoster,
        video: this.introVideo
      }
    }
    const film = this.filmFor ( which )
    const church = this.churches.find ( item => item.day === which )
    return {
      id: `day-${which}`,
      kicker: `Day ${which}`,
      title: film?.title ?? church?.name ?? `Day ${which}`,
      place: film?.place ?? church?.place ?? null,
      poster: film?.poster ?? null,
      video: film?.video ?? null
    }
  }

  public playFilm ( event: Event, id: string ): void {
    const video = ( event.currentTarget as HTMLElement ).parentElement?.querySelector ( "video" )
    if ( !( video instanceof HTMLVideoElement ) ) return
    if ( video.ended ) video.currentTime = 0
    this.playing.set ( id )
    void video.play ( )
  }

  public stopFilm ( id: string ): void {
    if ( this.playing ( ) === id ) this.playing.set ( null )
  }

  public arrowPin ( ): ( typeof this.pins )[number] | null {
    const day = this.arrowDay ( )
    return this.pins.find ( pin => pin.day === day ) ?? null
  }

  public filmFor ( day: number ): DayFilm | null {
    return DAY_FILMS.find ( film => film.day === day ) ?? null
  }

  public image ( path: string, width: number ): string {
    return `/api/img/${path}?w=${width}&f=webp`
  }

  public imageSrcset ( path: string ): string {
    return [ 360, 720, 1200 ]
      .map ( width => `${this.image ( path, width )} ${width}w` )
      .join ( ", " )
  }

  public media ( path: string ): string {
    return `/api/img/${path}`
  }

  public async sharePage ( ): Promise<void> {
    const url = new URL ( "/33-days", window.location.origin ).toString ( )
    const payload = {
      title: "33 Days of Prayer for Scotland",
      text: "A 33-day pilgrimage of the Rosary for the renewal of the Catholic faith in Scotland.",
      url
    }

    if ( typeof navigator.share === "function" ) {
      try {
        await navigator.share ( payload )
        return
      } catch ( error ) {
        if ( error instanceof DOMException && error.name === "AbortError" ) return
      }
    }

    try {
      await navigator.clipboard.writeText ( url )
      this.copied.set ( true )
      if ( this.copyTimer !== null ) clearTimeout ( this.copyTimer )
      this.copyTimer = setTimeout ( ( ) => this.copied.set ( false ), 2500 )
    } catch {
      this.copied.set ( false )
    }
  }

  private startingDay ( ): number | null {
    const today = this.pins.find ( pin => pin.day === this.status.day )
    return today?.day ?? this.pins[ 0 ]?.day ?? null
  }

  private lockPage ( locked: boolean ): void {
    this.document.body?.classList.toggle ( "overflow-hidden", locked )
  }
}
