import { DOCUMENT } from "@angular/common"
import { ChangeDetectionStrategy, Component, ElementRef, inject, input, viewChild } from "@angular/core"
import { QrCodeComponent } from "ng-qrcode"
import { IconComponent } from "../../icon/icon.component"

@Component ( {
  selector: "app-qr-download",
  imports: [ QrCodeComponent, IconComponent ],
  templateUrl: "./qr-download.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class QrDownloadComponent {
  public value = input.required<string> ( )
  public filename = input ( "revive-scotland-qr.png" )

  private readonly document = inject ( DOCUMENT )
  private readonly qrHost = viewChild<ElementRef<HTMLDivElement>> ( "qrHost" )

  public download ( ): void {
    const host = this.qrHost ( )?.nativeElement
    const canvas = host?.querySelector ( "canvas" ) as HTMLCanvasElement | null
    if ( !canvas ) return

    const url = canvas.toDataURL ( "image/png" )
    const link = this.document.createElement ( "a" )
    link.href = url
    link.download = this.filename ( )
    link.click ( )
  }
}
