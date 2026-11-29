import { ChangeDetectionStrategy, Component } from "@angular/core"
import { RouterLink } from "@angular/router"
import { IconComponent } from "@app/icon/icon.component"
import { DAY_PRAYERS, PILGRIMAGE_START_LABEL, pilgrimageStatus } from "./pilgrimage"

const status = pilgrimageStatus ( )
const todayImage = DAY_PRAYERS.find ( prayers => prayers.day === status.day )?.image ?? null
const todayAlt = DAY_PRAYERS.find ( prayers => prayers.day === status.day )?.imageAlt ?? null

const imageUrl = ( path: string, width: number ): string => `/api/img/${path}?w=${width}&f=webp`
const imageSet = ( path: string, widths: number[] ): string => {
  return widths.map ( width => `${imageUrl ( path, width )} ${width}w` ).join ( ", " )
}

@Component ( {
  selector: "app-prayer-banner",
  imports: [ RouterLink, IconComponent ],
  templateUrl: "./prayer-banner.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class PrayerBannerComponent {
  public readonly status = status
  public readonly startLabel = PILGRIMAGE_START_LABEL
  public readonly imageSrc = todayImage
    ? imageUrl ( todayImage, 960 )
    : imageUrl ( "33-days/consecration-card.jpg", 720 )
  public readonly imageSrcset = todayImage
    ? imageSet ( todayImage, [ 480, 960, 1400 ] )
    : imageSet ( "33-days/consecration-card.jpg", [ 360, 720 ] )
  public readonly imageSizes = todayImage ? "(max-width: 640px) 100vw, 20rem" : "10rem"
  public readonly imageWidth = todayImage ? 2000 : 720
  public readonly imageHeight = todayImage ? 1414 : 1280
  public readonly imageAlt = todayAlt ?? "Our Lady in prayer beside a map of Scotland"
  public readonly imageWide = todayImage !== null
}
