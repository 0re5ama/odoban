import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { WhereToBuyComponent } from './pages/where-to-buy/where-to-buy.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';
import { OdoBanditsPageComponent } from './pages/odo-bandits-page/odo-bandits-page.component';
import { FaqPageComponent } from './pages/faq-page/faq-page.component';
import { OdoShowPageComponent } from './pages/odo-show-page/odo-show-page.component';
import { ProductHomePageComponent } from './pages/product-home-page/product-home-page.component';
import { ScentPageComponent } from './pages/scent-page/scent-page.component';
import { AllProductsPageComponent } from './pages/all-products-page/all-products-page.component';
import { CategoryPageComponent } from './pages/category-page/category-page.component';
import { ScentLandingPageComponent } from './pages/scent-landing-page/scent-landing-page.component';
import { ApplicationLandingComponent } from './pages/application-landing/application-landing.component';
import { BlogPageComponent } from './pages/blog-page/blog-page.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { ApplicationsPageComponent } from './pages/applications-page/applications-page.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'our-story', component: OurStoryComponent },
  { path: 'where-to-buy', component: WhereToBuyComponent },
  { path: 'product-page', component: ProductPageComponent },
  { path: 'all-products', component: AllProductsPageComponent },
  { path: 'community', component: CommunityPageComponent },
  { path: 'odobandits', component: OdoBanditsPageComponent },
  { path: 'odoshow', component: OdoShowPageComponent },
  { path: 'products/:id', component: ProductPageComponent },
  { path: 'product-home', component: ProductHomePageComponent },
  { path: 'faq', component: FaqPageComponent },
  { path: 'scents', component: ScentPageComponent },
  { path: 'search/:q', component: SearchResultsComponent },
  { path: 'scents/:id', component: ScentPageComponent },
  { path: 'scent-landing', component: ScentLandingPageComponent },
  { path: 'application-landing', component: ApplicationLandingComponent },
  { path: 'applications', component: ApplicationsPageComponent },
  { path: 'applications/:id', component: ApplicationsPageComponent },
  { path: 'categories/:id', component: CategoryPageComponent },
  { path: 'blog', component: BlogPageComponent },
  { path: 'blog-detail/:slug', component: BlogDetailComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: 'search-results', component: SearchResultsComponent },

  { path: '**', component: PageNotFoundComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      useHash: false,
      scrollPositionRestoration: 'top',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
