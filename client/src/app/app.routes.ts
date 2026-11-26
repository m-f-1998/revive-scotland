import { Routes } from "@angular/router"
import { authGuard } from "../guards/auth.guard"
import { provideCharts, withDefaultRegisterables } from "ng2-charts"

export const routes: Routes = [
  {
    path: "",
    loadComponent: ( ) =>
      import ( "./user/home/home.component" ).then ( m => m.HomeComponent )
  },
  {
    path: "events",
    loadComponent: ( ) =>
      import ( "./user/events/events.component" ).then ( m => m.EventsComponent )
  },
  {
    path: "book/:orgSlug",
    loadComponent: ( ) =>
      import ( "./user/events/events.component" ).then ( m => m.EventsComponent )
  },
  {
    path: "gallery",
    loadComponent: ( ) =>
      import ( "./user/gallery/gallery.component" ).then ( m => m.GalleryComponent )
  },
  {
    path: "33-days",
    loadComponent: ( ) =>
      import ( "./user/thirty-three-days/thirty-three-days.component" ).then ( m => m.ThirtyThreeDaysComponent )
  },
  {
    path: "admin",
    redirectTo: "/admin/dashboard",
    pathMatch: "full"
  },
  {
    path: "admin",
    canActivate: [ authGuard ],
    children: [
      {
        path: "liturgyEditor",
        loadComponent: ( ) =>
          import ( "./admin/liturgy-editor/liturgy-editor.component" )
            .then ( m => m.LiturgyEditorComponent )
      },
      {
        path: "dashboard",
        providers: [ provideCharts ( withDefaultRegisterables ( ) ) ],
        loadComponent: ( ) =>
          import ( "./admin/dashboard/dashboard.component" )
            .then ( m => m.DashboardComponent )
      },
      {
        path: "fileExplorer",
        loadComponent: ( ) =>
          import ( "./admin/file-explorer/file-explorer.component" )
            .then ( m => m.FileExplorerComponent )
      },
      {
        path: "galleryEditor",
        loadComponent: ( ) =>
          import ( "./admin/gallery-editor/gallery-editor.component" )
            .then ( m => m.GalleryEditorComponent )
      },
      {
        path: "eventEditor",
        loadComponent: ( ) =>
          import ( "./admin/event-editor/event-editor.component" )
            .then ( m => m.EventEditorComponent )
      },
      {
        path: "organizations",
        loadComponent: ( ) =>
          import ( "./admin/organizations/organizations.component" )
            .then ( m => m.OrganizationsAdminComponent )
      },
      {
        path: "homeEditor",
        loadComponent: ( ) =>
          import ( "./admin/home-editor/home-editor.component" )
            .then ( m => m.HomeEditorComponent )
      }
    ]
  },
  {
    path: "liturgy",
    loadComponent: ( ) =>
      import ( "./user/liturgy/liturgy.component" ).then ( m => m.LiturgyComponent )
  },
  {
    path: "donate/thank-you",
    loadComponent: ( ) =>
      import ( "./user/donate-thankyou/donate-thankyou.component" ).then ( m => m.DonateThankyouComponent )
  },
  {
    path: "error",
    loadComponent: ( ) =>
      import ( "./user/error/error.component" ).then ( m => m.ErrorComponent )
  },
  {
    path: "error/:code",
    loadComponent: ( ) =>
      import ( "./user/error/error.component" ).then ( m => m.ErrorComponent )
  },
  {
    path: "**",
    redirectTo: "/error/404"
  }
]

