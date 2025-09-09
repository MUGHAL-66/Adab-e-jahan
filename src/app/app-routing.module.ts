import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { ServicesComponent } from './services/services.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { LoginComponent } from './login/login.component';
import { LogoutComponent } from './logout/logout.component';
import { UserAccountComponent } from './user-account/user-account.component'; // Import UserAccountComponent

// Import components related to user dashboard
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { DashboardOverviewComponent } from './dashboard-overview/dashboard-overview.component';  // Import DashboardOverviewComponent
import { BookRecommendationsComponent } from './book-recommendations/book-recommendations.component';
import { LibraryComponent } from './library/library.component';
import { RecentReadsComponent } from './recent-reads/recent-reads.component';
import { PurchaseHistoryComponent } from './purchase-history/purchase-history.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { BookReviewsComponent } from './book-reviews/book-reviews.component';
import { AccountSettingsComponent } from './account-settings/account-settings.component';
import { OrderTrackingComponent } from './order-tracking/order-tracking.component';
import { PaymentMethodsComponent } from './payment-methods/payment-methods.component';
import { ReadingProgressComponent } from './reading-progress/reading-progress.component';
import { SubscriptionManagementComponent } from './subscription-management/subscription-management.component';
import { SocialSharingComponent } from './social-sharing/social-sharing.component';
import { HelpCenterComponent } from './help-center/help-center.component';

const routes: Routes = [
  { path: '', component: LandingPageComponent }, // Default route to the landing page
  { path: 'services', component: ServicesComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'logout', component: LogoutComponent },
  { path: 'user-account', component: UserAccountComponent }, // UserAccount route

  // User Dashboard routes
  {
    path: 'user-dashboard', component: UserDashboardComponent, children: [
      { path: 'dashboard-overview', component: DashboardOverviewComponent },  // Default route for user dashboard overview
      { path: 'book-recommendations', component: BookRecommendationsComponent },
      { path: 'library', component: LibraryComponent },
      { path: 'recent-reads', component: RecentReadsComponent },
      { path: 'purchase-history', component: PurchaseHistoryComponent },
      { path: 'wishlist', component: WishlistComponent },
      { path: 'book-reviews', component: BookReviewsComponent },
      { path: 'account-settings', component: AccountSettingsComponent },
      { path: 'order-tracking', component: OrderTrackingComponent },
      { path: 'payment-methods', component: PaymentMethodsComponent },
      { path: 'reading-progress', component: ReadingProgressComponent },
      { path: 'subscription-management', component: SubscriptionManagementComponent },
      { path: 'social-sharing', component: SocialSharingComponent },
      { path: 'help-center', component: HelpCenterComponent }
    ]
  },

  { path: '**', redirectTo: '' } // Redirect unknown routes to the landing page
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
