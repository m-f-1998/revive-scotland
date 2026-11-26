import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit, signal, WritableSignal } from "@angular/core"
import { Meta, Title } from "@angular/platform-browser"
import { IconComponent } from "@app/icon/icon.component"
import type { SolidIcon } from "@app/icon/icon.registry"
import { FooterComponent } from "../components/footer/footer.component"
import { NavbarComponent } from "../components/navbar/navbar.component"
import {
  CHURCHES,
  DAILY_STEPS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  INTENTIONS,
  INTRO_AUDIO,
  INTRO_VIDEO,
  PILGRIMAGE_RANGE,
  pilgrimageStatus,
  STORIES,
  STORIES_EMAIL
} from "./pilgrimage"
import { projectOnScotland, SCOTLAND_HEIGHT, SCOTLAND_OUTLINE, SCOTLAND_WIDTH } from "./scotland-outline"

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
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class ThirtyThreeDaysComponent implements OnInit, OnDestroy {
  public readonly status = pilgrimageStatus ( )
  public readonly intentions = INTENTIONS
  public readonly steps = DAILY_STEPS
  public readonly stories = STORIES
  public readonly churches = CHURCHES
  public readonly pins = CHURCHES.flatMap ( church => {
    if ( church.lat === null || church.lng === null ) return []
    return [ { ...church, ...projectOnScotland ( church.lat, church.lng ) } ]
  } )
  public readonly scotlandOutline = SCOTLAND_OUTLINE
  public readonly scotlandWidth = SCOTLAND_WIDTH
  public readonly scotlandHeight = SCOTLAND_HEIGHT
  public readonly introAudio = INTRO_AUDIO
  public readonly introVideo = INTRO_VIDEO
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
  public readonly selectedStep: WritableSignal<number> = signal ( 0 )

  public readonly cardSrc = "/api/img/33-days/consecration-card.jpg?w=720&f=webp"
  public readonly cardSrcset = [ 360, 720 ]
    .map ( width => `/api/img/33-days/consecration-card.jpg?w=${width}&f=webp ${width}w` )
    .join ( ", " )
  public readonly prayerSrc = "/api/img/pilgrimage.jpg?w=1600&f=webp"
  public readonly prayerSrcset = [ 640, 1024, 1920 ]
    .map ( width => `/api/img/pilgrimage.jpg?w=${width}&f=webp ${width}w` )
    .join ( ", " )
  public readonly posterSrc = "/api/img/33-days/introduction-poster.jpg?w=720&f=webp"
  public readonly ladySrc = "/api/img/33-days/our-lady-of-aberdeen.jpg?w=960&f=webp"

  private copyTimer: ReturnType<typeof setTimeout> | null = null
  private previousTitle = ""
  private previousDescription: string | null = null
  private readonly title = inject ( Title )
  private readonly meta = inject ( Meta )

  public ngOnInit ( ): void {
    this.previousTitle = this.title.getTitle ( )
    this.previousDescription = this.meta.getTag ( "name='description'" )?.content ?? null
    this.title.setTitle ( PAGE_TITLE )
    this.meta.updateTag ( { name: "description", content: PAGE_DESCRIPTION } )
  }

  public ngOnDestroy ( ): void {
    if ( this.copyTimer !== null ) clearTimeout ( this.copyTimer )
    if ( this.previousTitle ) this.title.setTitle ( this.previousTitle )
    if ( this.previousDescription ) {
      this.meta.updateTag ( { name: "description", content: this.previousDescription } )
    }
  }

  public chooseStep ( index: number ): void {
    this.selectedStep.set ( index )
  }

  public image ( path: string, width: number ): string {
    return `/api/img/${path}?w=${width}&f=webp`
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
}
