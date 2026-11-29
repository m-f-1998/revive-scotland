import { DOCUMENT } from "@angular/common"
import { ChangeDetectionStrategy, Component, inject, OnInit, signal, WritableSignal } from "@angular/core"
import { ApiService } from "@app/services/api.service"
import { MediaDisplayComponent } from "../media-display/media-display.component"

interface AdorationContent {
  title: string
  body: string
  mediaUrl?: string
}

const FALLBACK: AdorationContent = {
  title: "Adoration Missions",
  body: "We offer to run a parish adoration mission in which we work together with the parish priest to prepare and run continuous adoration for set periods of time either with the goal of increasing already existing adoration in the parish or to help begin this devotional practice. For more information on what a mission can look like, please Contact Us.",
  mediaUrl: "adoration.jpg"
}

@Component ( {
  selector: "app-adoration-missions",
  imports: [ MediaDisplayComponent ],
  templateUrl: "./adoration-missions.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class AdorationMissionsComponent implements OnInit {
  public content: WritableSignal<AdorationContent> = signal ( FALLBACK )

  private readonly apiSvc: ApiService = inject ( ApiService )
  private readonly document = inject ( DOCUMENT )

  public ngOnInit ( ): void {
    this.apiSvc.get ( "/api/content/site-content/adoration" ).then ( data => {
      const res = data as Partial<AdorationContent>
      if ( res.title ) this.content.set ( { ...FALLBACK, ...res } )
    } ).catch ( ( ) => { /* keep fallback */ } )
  }

  public goToContact ( ): void {
    this.document.getElementById ( "contact" )?.scrollIntoView ( { behavior: "smooth" } )
  }
}
