import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomePageComponent } from "./pages/home-page/home-page.component";
import { PageNotFoundComponent } from "./pages/page-not-found/page-not-found.component";
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'our-story', component: OurStoryComponent },
  { path: 'community', component: CommunityPageComponent },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
