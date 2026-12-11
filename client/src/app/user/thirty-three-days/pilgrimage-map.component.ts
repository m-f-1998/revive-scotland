import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  input,
  OnDestroy,
  output,
  signal,
  viewChild,
  WritableSignal
} from "@angular/core"
import * as L from "leaflet"
import type { PilgrimageChurch } from "./pilgrimage"

type MapScope = "scotland" | "uk" | "all" | "focus"

interface LocatedChurch extends PilgrimageChurch {
  lat: number
  lng: number
}

const MAP_TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
const TILE_ATTRIBUTION = "Tiles &copy; <a href=\"https://www.esri.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Esri</a>"

const isInScotland = ( lat: number, lng: number ): boolean =>
  lat >= 54.5 && lat <= 61 && lng >= -8 && lng <= -0.5

const isInUk = ( lat: number, lng: number ): boolean =>
  lat >= 49.5 && lat <= 61 && lng >= -8.5 && lng <= 2

@Component ( {
  selector: "app-pilgrimage-map",
  templateUrl: "./pilgrimage-map.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class PilgrimageMapComponent implements OnDestroy {
  public readonly churches = input.required<readonly PilgrimageChurch[]> ( )
  public readonly selectedDay = input<number | null> ( null )
  public readonly todayDay = input<number | null> ( null )
  public readonly selectChurch = output<number> ( )
  public readonly watchChurch = output<number> ( )

  public readonly activeScope: WritableSignal<MapScope> = signal ( "scotland" )
  public readonly locatedChurches = computed ( ( ): LocatedChurch[] =>
    this.churches ( ).filter (
      ( church ): church is LocatedChurch => church.lat !== null && church.lng !== null
    )
  )
  public readonly hasEnglandOrWales = computed ( ( ): boolean =>
    this.locatedChurches ( ).some (
      church => isInUk ( church.lat, church.lng ) && !isInScotland ( church.lat, church.lng )
    )
  )
  public readonly hasOverseas = computed ( ( ): boolean =>
    this.locatedChurches ( ).some ( church => !isInUk ( church.lat, church.lng ) )
  )
  public readonly todayChurch = computed ( ( ): LocatedChurch | null => {
    const day = this.todayDay ( )
    if ( day === null ) return null
    return this.locatedChurches ( ).find ( church => church.day === day ) ?? null
  } )
  public readonly selectedChurch = computed ( ( ): LocatedChurch | null => {
    const day = this.selectedDay ( )
    if ( day === null ) return null
    return this.locatedChurches ( ).find ( church => church.day === day ) ?? null
  } )

  private readonly mapHost = viewChild<ElementRef<HTMLElement>> ( "mapHost" )
  private map: L.Map | null = null
  private markers = new Map<number, L.Marker> ( )

  public constructor ( ) {
    afterNextRender ( ( ) => {
      this.initMap ( )
    } )

    effect ( ( ) => {
      const active = this.selectedDay ( )
      this.updateMarkerStyles ( active )
    } )
  }

  public ngOnDestroy ( ): void {
    this.map?.remove ( )
    this.map = null
    this.markers.clear ( )
  }

  public fitScope ( scope: Exclude<MapScope, "focus"> ): void {
    if ( !this.map ) return
    const all = this.locatedChurches ( )
    if ( all.length === 0 ) return

    let subset = all
    if ( scope === "scotland" ) {
      const scotland = all.filter ( church => isInScotland ( church.lat, church.lng ) )
      if ( scotland.length > 0 ) subset = scotland
    } else if ( scope === "uk" ) {
      const uk = all.filter ( church => isInUk ( church.lat, church.lng ) )
      if ( uk.length > 0 ) subset = uk
    }

    this.activeScope.set ( scope )
    const bounds = L.latLngBounds ( subset.map ( church => [ church.lat, church.lng ] as [ number, number ] ) )
    this.map.fitBounds ( bounds, {
      padding: [ 36, 36 ],
      maxZoom: 11,
      animate: true
    } )
  }

  public focusChurch ( church: LocatedChurch ): void {
    this.selectChurch.emit ( church.day )
    this.panToChurch ( church, 11 )
  }

  public panToDay ( day: number ): void {
    const church = this.locatedChurches ( ).find ( item => item.day === day )
    if ( !church ) return
    this.panToChurch ( church, Math.max ( this.map?.getZoom ( ) ?? 8, 9 ) )
  }

  private initMap ( ): void {
    const host = this.mapHost ( )?.nativeElement
    if ( !host ) return

    const map = L.map ( host, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true
    } )
    this.map = map

    L.tileLayer ( MAP_TILES, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 18
    } ).addTo ( map )

    const active = this.selectedDay ( )
    for ( const church of this.locatedChurches ( ) ) {
      const marker = L.marker ( [ church.lat, church.lng ], {
        icon: this.createPinIcon ( church.day, church.day === active ),
        zIndexOffset: church.day === active ? 1000 : church.day,
        title: `Day ${church.day} · ${church.name}, ${church.place}`
      } ).addTo ( map )

      marker.on ( "click", ( ) => {
        this.selectChurch.emit ( church.day )
        this.panToChurch ( church, Math.max ( map.getZoom ( ), 8 ) )
      } )

      this.markers.set ( church.day, marker )
    }

    const initialChurch = this.selectedChurch ( )
    if ( initialChurch && !isInScotland ( initialChurch.lat, initialChurch.lng ) ) {
      this.fitScope ( isInUk ( initialChurch.lat, initialChurch.lng ) ? "uk" : "all" )
    } else {
      this.fitScope ( "scotland" )
    }
  }

  private panToChurch ( church: LocatedChurch, zoom: number ): void {
    if ( !this.map ) return
    this.activeScope.set ( "focus" )
    this.map.flyTo ( [ church.lat, church.lng ], zoom, {
      duration: 0.55
    } )
  }

  private updateMarkerStyles ( activeDay: number | null ): void {
    for ( const [ day, marker ] of this.markers.entries ( ) ) {
      const isActive = day === activeDay
      marker.setIcon ( this.createPinIcon ( day, isActive ) )
      marker.setZIndexOffset ( isActive ? 1000 : day )
    }
  }

  private createPinIcon ( day: number, active: boolean ): L.DivIcon {
    const size = active ? 36 : 30
    return L.divIcon ( {
      className: "pilgrimage-pin",
      html: `<span class="pilgrimage-pin-dot${active ? " is-active" : ""}">${day}</span>`,
      iconSize: [ size, size ],
      iconAnchor: [ size / 2, size / 2 ]
    } )
  }
}
