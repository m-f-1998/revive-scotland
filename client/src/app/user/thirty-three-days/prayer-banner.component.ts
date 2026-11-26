import { ChangeDetectionStrategy, Component } from "@angular/core"
import { RouterLink } from "@angular/router"
import { IconComponent } from "@app/icon/icon.component"
import { PILGRIMAGE_START_LABEL, pilgrimageStatus } from "./pilgrimage"

@Component ( {
  selector: "app-prayer-banner",
  imports: [ RouterLink, IconComponent ],
  templateUrl: "./prayer-banner.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class PrayerBannerComponent {
  public readonly status = pilgrimageStatus ( )
  public readonly startLabel = PILGRIMAGE_START_LABEL
}
