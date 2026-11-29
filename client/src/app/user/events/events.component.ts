import { DOCUMENT } from "@angular/common"
import { ChangeDetectionStrategy, Component, inject, isDevMode, OnInit, signal, WritableSignal } from "@angular/core"
import { HttpErrorResponse } from "@angular/common/http"
import { ActivatedRoute, Router } from "@angular/router"
import { FormlyFieldConfig } from "@ngx-formly/core"
import { FooterComponent } from "@components/footer/footer.component"
import { DatesService } from "@services/dates.service"
import { EventsService, ReviveEvent } from "@services/events.service"
import { ContactComponent } from "@components/contact/contact.component"
import { SliderComponent } from "@components/slider/slider.component"
import { FormlyService } from "../../services/formly.service"
import { NavbarComponent } from "../components/navbar/navbar.component"
import { ModalService } from "@app/services/modal.service"
import { InputDialogComponent } from "../../formly/input-dialog/input-dialog.component"
import { ToastrService } from "@m-f-1998/ngx-toastr"
import { ApiService } from "../../services/api.service"
import { IconComponent } from "../../icon/icon.component"
import { getDefaultRegistrationFields } from "./registration-form.defaults"
import { SuccessModalComponent } from "./success-modal/success-modal.component"
import { ErrorModalComponent } from "./error-modal/error-modal.component"
import { EventDetailsModalComponent } from "./event-details-modal/event-details-modal.component"
import { downloadEventIcs, getGoogleMapsUrl } from "./event-download.utils"
import { pickRandomQuote, EvangelisationQuote } from "./evangelisation-quotes"
import { RecaptchaAction, RecaptchaActionName } from "../../shared/recaptcha-actions"
import { parseRecaptchaApiError } from "../../shared/recaptcha-api-error"
import { RecaptchaExecuteService } from "../../services/recaptcha-execute.service"
import { OrganizationService } from "../../services/organization.service"
import { PublicOrganization } from "../../interfaces/organization.interface"

@Component ( {
  selector: "app-events",
  imports: [
    FooterComponent,
    IconComponent,
    ContactComponent,
    SliderComponent,
    NavbarComponent
  ],
  templateUrl: "./events.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
} )
export class EventsComponent implements OnInit {
  public slides = [
    {
      title: "Upcoming Events",
      content: "Revive Scotland",
      image: "gallery/skye/skye-1.jpg"
    },
    {
      title: "Upcoming Events",
      content: "Revive Scotland",
      image: "gallery/skye/skye-3.jpg"
    },
  ]

  public readonly events: WritableSignal<Array<ReviveEvent>> = signal ( [ ] )
  public readonly pastEvents: WritableSignal<Array<ReviveEvent>> = signal ( [ ] )
  public readonly showArchive: WritableSignal<boolean> = signal ( false )
  public readonly loading: WritableSignal<boolean> = signal ( true )
  public readonly loadingArchive: WritableSignal<boolean> = signal ( false )
  public readonly resumePaymentUrl: WritableSignal<string | null> = signal ( null )
  public readonly quote: WritableSignal<EvangelisationQuote> = signal ( pickRandomQuote ( ) )
  public readonly highlightedEventId: WritableSignal<string | null> = signal ( null )
  public readonly partnerOrgSlug: WritableSignal<string | null> = signal ( null )
  public readonly partnerOrg: WritableSignal<PublicOrganization | null> = signal ( null )
  public readonly partnerOrgUnavailable: WritableSignal<boolean> = signal ( false )
  public readonly embedMode: WritableSignal<boolean> = signal ( false )
  public readonly returnUrl: WritableSignal<string | null> = signal ( null )

  public readonly eventsSvc: EventsService = inject ( EventsService )
  public readonly dateSvc: DatesService = inject ( DatesService )
  public readonly formlySvc: FormlyService = inject ( FormlyService )

  /** Exposed for capacity bar width in template. */
  protected readonly Math = Math

  private readonly orgSvc: OrganizationService = inject ( OrganizationService )
  private readonly modalSvc: ModalService = inject ( ModalService )
  private readonly toastrSvc: ToastrService = inject ( ToastrService )
  private readonly apiSvc: ApiService = inject ( ApiService )
  private readonly recaptchaExecuteSvc: RecaptchaExecuteService = inject ( RecaptchaExecuteService )
  private readonly route: ActivatedRoute = inject ( ActivatedRoute )
  private readonly router: Router = inject ( Router )
  private readonly document = inject ( DOCUMENT )
  private heightWatchStarted = false
  private heightPaused = false
  private postedHeight = 0

  public constructor ( ) {
    const embed = this.route.snapshot.queryParamMap.get ( "embed" ) === "1"
    this.embedMode.set ( embed )
    if ( embed ) this.document.documentElement.classList.add ( "booking-embed" )
  }

  public ngOnInit ( ) {
    this.quote.set ( pickRandomQuote ( ) )
    const returnParam = this.route.snapshot.queryParamMap.get ( "return" )
    if ( returnParam ) {
      this.returnUrl.set ( returnParam )
    }
    void this.bootstrapBookingPage ( )
  }

  public isPartnerBooking ( ): boolean {
    return !!this.partnerOrgSlug ( )
  }

  public showPublicEventChrome ( ): boolean {
    return !this.loading ( ) && !this.partnerOrgUnavailable ( )
  }

  public openEventDetails ( event: ReviveEvent ): void {
    void this.coverParish ( true ).then ( () => {
      const modalRef = this.modalSvc.open ( EventDetailsModalComponent, {
        centered: true,
        panelClass: "modal-event-details",
        ...this.embedDialogChrome ( )
      } )
      modalRef.setInput ( "event", event )
      void modalRef.result.then ( () => this.coverParish ( false ), () => this.coverParish ( false ) )
    } )
  }

  public isHighlighted ( eventId: string ): boolean {
    return this.highlightedEventId ( ) === eventId
  }

  public getGoogleMapsUrl ( location: string ): string {
    return getGoogleMapsUrl ( location )
  }

  public downloadIcs ( event: ReviveEvent ): void {
    downloadEventIcs ( event )
  }

  public async toggleArchive ( ): Promise<void> {
    const next = !this.showArchive ( )
    this.showArchive.set ( next )
    if ( next && this.pastEvents ( ).length === 0 ) {
      this.loadingArchive.set ( true )
      try {
        const orgSlug = this.eventsSvc.getOrganizationSlug ( )
        const archiveQs = orgSlug ? `?org=${encodeURIComponent ( orgSlug )}` : ""
        const res = await this.apiSvc.get ( `/api/events/archive${archiveQs}` ) as { events: ReviveEvent [ ] }
        this.pastEvents.set ( res.events || [ ] )
      } catch ( e ) {
        if ( isDevMode ( ) ) console.error ( e )
        this.toastrSvc.error ( "Could not load past events." )
      } finally {
        this.loadingArchive.set ( false )
      }
    }
  }

  public async openContactForm ( event: ReviveEvent ) {
    const current = this.events ( ).find ( e => e.id === event.id ) || event

    if ( current.comingSoon ) {
      this.toastrSvc.info ( "Registration is not yet open for this event." )
      return
    }

    if ( current.isFull && !current.waitlistOpen && current.donationRequired === "required" ) {
      this.toastrSvc.error ( "This event is fully booked." )
      return
    }

    const needsPayment = current.donationRequired === "required"
    const waitlistOnly = !!current.isFull && !!current.waitlistOpen
    await this.coverParish ( true )
    const modalRef = this.modalSvc.open ( InputDialogComponent, {
      centered: true,
      ...this.embedDialogChrome ( )
    } )
    if ( this.embedMode ( ) ) this.focusDialogField ( )
    modalRef.setInput ( "title", waitlistOnly ? `Join waitlist — ${current.title}` : `Register for ${current.title}` )
    modalRef.setInput (
      "body",
      waitlistOnly
        ? `This event is full. You can join the waitlist for "${current.title}". We'll contact you if a place opens.`
        : needsPayment
          ? `Please fill out the form below. You'll be taken to Stripe to pay — your registration is only confirmed after payment succeeds.`
          : `Please fill out the form below to register for "${current.title}". You'll receive a confirmation email shortly after submitting.`
    )
    modalRef.setInput (
      "confirmText",
      needsPayment ? "Proceed to Payment" : "Submit"
    )
    modalRef.setInput ( "recaptchaActive", true )
    modalRef.setInput (
      "recaptchaAction",
      waitlistOnly ? RecaptchaAction.eventWaitlist : RecaptchaAction.eventRegister
    )

    const fields = this.buildRegistrationFields ( current )
    modalRef.setInput ( "fields", fields )

    await modalRef.result.then ( async ( result: Record<string, unknown> ) => {
      if ( !result ) {
        this.coverParish ( false )
        return
      }
      if ( result ) {
        if ( !modalRef.componentInstance.captchaToken ) {
          console.error ( "No reCAPTCHA token available." )
          this.coverParish ( false )
          return
        }

        this.loading.set ( true )
        const recaptchaAction: RecaptchaActionName = waitlistOnly
          ? RecaptchaAction.eventWaitlist
          : RecaptchaAction.eventRegister
        let recaptchaToken = modalRef.componentInstance.captchaToken
        let lastRecaptchaError: ReturnType<typeof parseRecaptchaApiError>

        try {
          for ( let attempt = 1; attempt <= 2; attempt++ ) {
            try {
              const res = await this.apiSvc.post ( `/api/events/${current.id}/register`, {
                ...result,
                recaptchaToken,
                recaptchaAction,
                ...( this.returnUrl ( ) ? { returnUrl: this.returnUrl ( ) } : { } )
              } ) as { message: string; checkoutUrl?: string; donateLaterUrl?: string; draftId?: string; cancelToken?: string }

              if ( res.checkoutUrl ) {
                const alreadyRegistered = ( res as { status?: string } ).status === "completed"
                if ( res.draftId ) {
                  sessionStorage.setItem ( "checkoutDraftId", res.draftId )
                  sessionStorage.setItem ( "checkoutUrl", res.checkoutUrl )
                  sessionStorage.setItem ( "checkoutEventTitle", current.title )
                  sessionStorage.setItem ( "checkoutIsOptionalDonation", alreadyRegistered ? "1" : "0" )
                  if ( res.cancelToken ) {
                    sessionStorage.setItem ( "checkoutCancelToken", res.cancelToken )
                  }
                }
                this.toastrSvc.info (
                  alreadyRegistered
                    ? "You're registered. Taking you to Stripe to complete your optional donation."
                    : "Taking you to Stripe. Your registration is not saved until payment is completed.",
                  alreadyRegistered ? "Optional donation" : "Payment required",
                  { timeOut: 6000 }
                )
                await new Promise ( resolve => setTimeout ( resolve, 900 ) )
                const target = window.top || window
                target.location.href = res.checkoutUrl
              } else if ( !this.returnToParish (
                ( res as { status?: string } ).status === "waitlist" ? "waitlist" : "completed",
                current.title,
                current.id
              ) ) {
                const successRef = this.modalSvc.open ( SuccessModalComponent, {
                  centered: true,
                  bare: true,
                  ...this.embedDialogChrome ( )
                } )
                successRef.setInput ( "eventTitle", current.title )
                successRef.setInput ( "status", ( res as { status?: string } ).status === "waitlist" ? "waitlist" : "completed" )
                void successRef.result.then ( () => this.coverParish ( false ), () => this.coverParish ( false ) )
                void this.getEvents ( true )
              }
              return
            } catch ( postError ) {
              const recaptchaError = parseRecaptchaApiError ( postError )
              if ( recaptchaError?.retryable && attempt < 2 ) {
                try {
                  recaptchaToken = await this.recaptchaExecuteSvc.execute ( recaptchaAction )
                  continue
                } catch {
                  // Fall through to show the server message from the failed attempt.
                }
              }

              lastRecaptchaError = recaptchaError
              throw postError
            }
          }
        } catch ( e ) {
          if ( isDevMode ( ) ) {
            console.error ( e )
          }
          const recaptchaError = lastRecaptchaError ?? parseRecaptchaApiError ( e )
          const apiMessage = recaptchaError?.message
            ?? ( e instanceof HttpErrorResponse
              ? ( typeof e.error === "string" ? e.error : e.error?.message )
              : undefined )

          const errorRef = this.modalSvc.open ( ErrorModalComponent, {
            centered: true,
            bare: true,
            ...this.embedDialogChrome ( )
          } )
          errorRef.setInput ( "title", recaptchaError?.retryable ? "Security check incomplete" : "Registration Error" )
          errorRef.setInput (
            "message",
            apiMessage || "An error occurred while submitting your registration. Please try again later."
          )
          errorRef.setInput ( "type", recaptchaError?.retryable ? "warning" : "error" )
          void errorRef.result.then ( () => this.coverParish ( false ), () => this.coverParish ( false ) )
        } finally {
          this.loading.set ( false )
        }
      }
    } ).catch ( ( ) => {
      this.coverParish ( false )
    } )
  }

  private async bootstrapBookingPage ( ): Promise<void> {
    const orgSlug = this.resolvePartnerOrgSlug ( )
    if ( orgSlug ) {
      this.partnerOrgSlug.set ( orgSlug )
      this.eventsSvc.configureOrganization ( orgSlug )
      const org = await this.orgSvc.getPublicOrganization ( orgSlug )
      if ( !org ) {
        this.partnerOrgUnavailable.set ( true )
        this.loading.set ( false )
        return
      }
      this.partnerOrg.set ( org )
      if ( !this.returnUrl ( ) && org.websiteUrl ) {
        this.returnUrl.set ( org.websiteUrl )
      }
    }

    await this.getEvents ( true )
    void this.reconcileStoredCheckoutState ( )
    this.checkQueryParameters ( )
  }

  private resolvePartnerOrgSlug ( ): string | null {
    let route = this.route.snapshot
    while ( route ) {
      const slug = route.paramMap.get ( "orgSlug" )
      if ( slug ) return slug
      route = route.parent!
    }
    return null
  }

  private focusEventFromQuery ( eventId: string ): void {
    this.highlightedEventId.set ( eventId )

    const scrollToEvent = ( ): void => {
      this.document.getElementById ( `event-${eventId}` )?.scrollIntoView ( { behavior: "smooth", block: "center" } )
    }

    requestAnimationFrame ( ( ) => {
      scrollToEvent ( )
      window.setTimeout ( scrollToEvent, 400 )
      // open the event details modal if the event is still highlighted after a short delay
      window.setTimeout ( ( ) => {
        if ( this.isHighlighted ( eventId ) ) {
          const event = this.events ( ).find ( e => e.id === eventId )
          if ( event ) {
            this.openEventDetails ( event )
          }
        }
      }, 600 )
    } )
  }

  /**
   * Ensure Name, Email, and Phone are always present on the public form.
   * Events saved before defaults existed may only have custom fields.
   */
  private buildRegistrationFields ( event: ReviveEvent ): FormlyFieldConfig [ ] {
    const existing = [ ...( event.contactFormFields || [ ] ) ]
    const keys = new Set (
      existing.map ( f => String ( f.key || "" ).toLowerCase ( ) )
    )

    const defaults = getDefaultRegistrationFields ( this.formlySvc )
    const missing = defaults.filter ( field => !keys.has ( String ( field.key || "" ).toLowerCase ( ) ) )
    const fields = [ ...missing, ...existing ]

    if ( event.donationRequired === "optional" && !event.isFull ) {
      fields.push ( this.formlySvc.CheckboxInput ( "optInDonation", {
        label: `Include an optional donation?`
      }, {
        className: "block mb-4"
      } ) )
      fields.push ( {
        key: "customDonationAmount",
        type: "input",
        defaultValue: ( event.donationPrice || 0 ) / 100,
        className: "block mb-4",
        props: {
          label: "Donation Amount (£)",
          type: "number",
          placeholder: ( ( event.donationPrice || 0 ) / 100 ).toFixed ( 2 ),
          required: true,
          min: 0.50,
          step: 0.01
        },
        expressions: {
          hide: ( formlyField: FormlyFieldConfig ) => !formlyField.model?.optInDonation
        }
      } )
    }

    return fields
  }

  private checkQueryParameters ( ): void {
    this.route.queryParams.subscribe ( params => {
      const status = params [ "registration" ] as string | undefined
      const eventId = params [ "eventId" ] as string | undefined
      const draftId = ( params [ "draftId" ] as string | undefined )
        || sessionStorage.getItem ( "checkoutDraftId" )
        || undefined

      if ( ( status === "success" || status === "cancelled" ) && this.returnToParish (
        status === "cancelled" ? "cancelled" : ( params [ "status" ] === "waitlist" ? "waitlist" : "completed" ),
        String ( params [ "event" ] || sessionStorage.getItem ( "checkoutEventTitle" ) || "" ),
        String ( eventId || "" ),
        params [ "optional" ] === "1"
      ) ) return

      if ( status === "success" ) {
        const title = sessionStorage.getItem ( "checkoutEventTitle" )
          || this.events ( ).find ( e => e.id === eventId )?.title
          || ""
        const cancelToken = sessionStorage.getItem ( "checkoutCancelToken" ) || undefined
        void this.showRegistrationSuccess ( draftId, title, cancelToken, eventId )
        this.clearStoredCheckoutState ( )
        this.clearQueryParams ( )
      } else if ( status === "cancelled" ) {
        const cancelToken = sessionStorage.getItem ( "checkoutCancelToken" ) || undefined
        void this.handlePaymentCancelled ( draftId, cancelToken )
        this.clearQueryParams ( )
      } else if ( eventId && this.events ( ).some ( e => e.id === eventId ) ) {
        this.focusEventFromQuery ( eventId )
        this.clearQueryParams ( )
      }
    } )
  }

  private async handlePaymentCancelled (
    draftId: string | undefined,
    cancelToken: string | undefined
  ): Promise<void> {
    const isOptionalDonation = sessionStorage.getItem ( "checkoutIsOptionalDonation" ) === "1"
    await this.sendPaymentPromptAfterCancel ( draftId, cancelToken )

    const errorRef = this.modalSvc.open ( ErrorModalComponent, {
      centered: true,
      bare: true
    } )
    errorRef.setInput ( "title", "Payment Cancelled" )
    errorRef.setInput (
      "message",
      isOptionalDonation
        ? "Your optional donation wasn't completed, but your registration is still confirmed. Use the resume payment link above when you're ready, or contact us if you need help."
        : "Payment was cancelled, so your registration was not completed. Use the resume payment link above to try again, or contact us if you need help."
    )
    errorRef.setInput ( "type", "warning" )

    this.clearQueryParams ( )
  }

  private async showRegistrationSuccess (
    draftId: string | undefined,
    title: string,
    cancelToken?: string,
    eventId?: string
  ): Promise<void> {
    if ( draftId && cancelToken ) {
      const status = await this.pollCheckoutStatus ( draftId, cancelToken )
      if ( status === "pending" ) {
        const warnRef = this.modalSvc.open ( ErrorModalComponent, { centered: true, bare: true } )
        warnRef.setInput ( "title", "Payment Processing" )
        warnRef.setInput ( "message", "Your payment is still being confirmed. You'll receive confirmation shortly — if not, contact us with your receipt." )
        warnRef.setInput ( "type", "warning" )
        return
      }
      if ( status === "refunded" ) {
        const errRef = this.modalSvc.open ( ErrorModalComponent, { centered: true, bare: true } )
        errRef.setInput ( "title", "Event Fully Booked" )
        errRef.setInput ( "message", "Your payment was refunded because the event filled up before it completed. Contact us if you don't see the refund within a few days." )
        errRef.setInput ( "type", "warning" )
        return
      }
      if ( status === "not_found" ) {
        const warnRef = this.modalSvc.open ( ErrorModalComponent, { centered: true, bare: true } )
        warnRef.setInput ( "title", "Payment Processing" )
        warnRef.setInput ( "message", "Your payment was received and we're confirming your place. If you don't hear from us, contact us with your Stripe receipt." )
        warnRef.setInput ( "type", "warning" )
        return
      }
      if ( status !== "paid" ) {
        return
      }
    }

    await this.getEvents ( true )

    const resolvedTitle = title
      || this.events ( ).find ( e => e.id === eventId )?.title
      || ""

    const successRef = this.modalSvc.open ( SuccessModalComponent, { centered: true, bare: true } )
    successRef.setInput ( "eventTitle", resolvedTitle )
  }

  /** Poll a few times so a slow webhook doesn't flash a false failure. */
  private async pollCheckoutStatus (
    draftId: string,
    cancelToken: string
  ): Promise<string | undefined> {
    const delays = [ 0, 800, 1600, 2500 ]
    let last: string | undefined
    for ( const wait of delays ) {
      if ( wait ) await new Promise ( r => setTimeout ( r, wait ) )
      try {
        const res = await this.apiSvc.get ( `/api/events/checkout-draft/${draftId}/status`, {
          cancelToken
        } ) as { status?: string }
        last = res?.status
        if ( last === "paid" || last === "refunded" ) return last
      } catch {
        return undefined
      }
    }
    return last
  }

  private clearStoredCheckoutState ( ): void {
    sessionStorage.removeItem ( "checkoutDraftId" )
    sessionStorage.removeItem ( "checkoutCancelToken" )
    sessionStorage.removeItem ( "checkoutUrl" )
    sessionStorage.removeItem ( "checkoutEventTitle" )
    sessionStorage.removeItem ( "checkoutIsOptionalDonation" )
    this.resumePaymentUrl.set ( null )
  }

  private async reconcileStoredCheckoutState ( ): Promise<void> {
    const draftId = sessionStorage.getItem ( "checkoutDraftId" )
    const cancelToken = sessionStorage.getItem ( "checkoutCancelToken" )
    const cachedUrl = sessionStorage.getItem ( "checkoutUrl" )

    if ( cachedUrl && !this.resumePaymentUrl ( ) ) {
      this.resumePaymentUrl.set ( cachedUrl )
    }

    if ( !draftId || !cancelToken ) return

    try {
      const res = await this.apiSvc.get ( `/api/events/checkout-draft/${draftId}/status`, {
        cancelToken
      } ) as { status?: string }
      if ( res.status === "not_found" || res.status === "refunded" ) {
        this.clearStoredCheckoutState ( )
      }
    } catch {
      // Leave banner in place if status cannot be checked
    }
  }

  private async sendPaymentPromptAfterCancel (
    draftId: string | undefined,
    cancelToken?: string
  ): Promise<void> {
    if ( !draftId || !cancelToken ) return
    try {
      const res = await this.apiSvc.post ( `/api/events/checkout-draft/${draftId}/discard`, { cancelToken } ) as {
        hostedInvoiceUrl?: string | null
        checkoutUrl?: string | null
        cancelToken?: string
      }
      const payUrl = res?.checkoutUrl || res?.hostedInvoiceUrl
      if ( payUrl ) {
        this.resumePaymentUrl.set ( payUrl )
        sessionStorage.setItem ( "checkoutUrl", payUrl )
      }
      if ( res?.cancelToken ) {
        sessionStorage.setItem ( "checkoutCancelToken", res.cancelToken )
      }
      sessionStorage.setItem ( "checkoutDraftId", draftId )
    } catch ( e ) {
      if ( isDevMode ( ) ) {
        console.warn ( "Failed to create resume payment link after cancel:", e )
      }
    }
  }

  private embedDialogChrome ( ): { autoFocus?: boolean; restoreFocus?: boolean } {
    if ( !this.embedMode ( ) ) return { }
    return { autoFocus: false, restoreFocus: false }
  }

  private focusDialogField ( ): void {
    requestAnimationFrame ( () => {
      const field = this.document.querySelector<HTMLElement> (
        ".cdk-overlay-container input, .cdk-overlay-container textarea, .cdk-overlay-container select"
      )
      field?.focus ( { preventScroll: true } )
    } )
  }

  private coverParish ( open: boolean ): Promise<void> {
    if ( !this.embedMode ( ) || window.parent === window ) return Promise.resolve ( )
    this.heightPaused = open
    window.parent.postMessage ( { type: "revive-embed-cover", open }, "*" )
    if ( !open ) {
      requestAnimationFrame ( () => this.postEmbedHeight ( ) )
      return Promise.resolve ( )
    }
    return new Promise ( resolve => {
      let settled = false
      let timer = 0
      const finish = () => {
        if ( settled ) return
        settled = true
        window.clearTimeout ( timer )
        window.removeEventListener ( "message", onReady )
        resolve ( )
      }
      const onReady = ( event: MessageEvent ) => {
        if ( event.source !== window.parent ) return
        const data = event.data as { type?: string }
        if ( data?.type !== "revive-embed-ready" ) return
        finish ( )
      }
      window.addEventListener ( "message", onReady )
      timer = window.setTimeout ( finish, 300 )
    } )
  }

  private postEmbedHeight ( ): void {
    if ( this.heightPaused || !this.embedMode ( ) || window.parent === window ) return
    const root = this.document.querySelector ( ".embed-root" )
    if ( !root ) return
    const height = Math.ceil ( root.getBoundingClientRect ( ).height )
    if ( height < 40 || Math.abs ( height - this.postedHeight ) < 2 ) return
    this.postedHeight = height
    window.parent.postMessage ( { type: "revive-embed-height", height }, "*" )
  }

  private returnToParish (
    status: "completed" | "waitlist" | "cancelled",
    title: string,
    eventId: string,
    optional = false
  ): boolean {
    if ( !this.embedMode ( ) ) return false
    const base = this.returnUrl ( )
    if ( !base ) return false
    const registration = status === "cancelled" ? "cancelled" : "success"
    let toldParish = false
    try {
      const url = new URL ( base )
      url.searchParams.set ( "registration", registration )
      url.searchParams.set ( "status", status )
      url.searchParams.set ( "event", title )
      url.searchParams.set ( "eventId", eventId )
      if ( optional ) url.searchParams.set ( "optional", "1" )
      if ( window.parent !== window ) {
        window.parent.postMessage ( {
          type: "revive-embed-result",
          registration,
          status,
          event: title,
          eventId,
          ...( optional ? { optional: "1" } : { } )
        }, "*" )
        toldParish = true
      }
      this.coverParish ( false )
      const target = window.top || window
      target.location.assign ( url.toString ( ) )
      return true
    } catch {
      return toldParish
    }
  }

  private clearQueryParams ( ): void {
    this.router.navigate ( [ ], {
      relativeTo: this.route,
      queryParams: {
        registration: null,
        draftId: null,
        cancelToken: null,
        eventId: null
      },
      queryParamsHandling: "merge"
    } )
  }

  private async getEvents ( force = false ) {
    try {
      this.events.set ( await this.eventsSvc.getEvents ( force ) )
    } catch ( e ) {
      if ( isDevMode ( ) ) {
        console.error ( e )
      }
    } finally {
      this.loading.set ( false )
      if ( this.embedMode ( ) ) {
        requestAnimationFrame ( () => requestAnimationFrame ( () => this.watchEmbedHeight ( ) ) )
      }
    }
  }

  private watchEmbedHeight ( ): void {
    if ( this.heightWatchStarted || !this.embedMode ( ) || window.parent === window ) return
    const root = this.document.querySelector ( ".embed-root" )
    if ( !root ) return
    this.heightWatchStarted = true
    this.postEmbedHeight ( )
    const observer = new ResizeObserver ( () => this.postEmbedHeight ( ) )
    observer.observe ( root )
  }
}
