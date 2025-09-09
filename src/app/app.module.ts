import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ServicesComponent } from './services/services.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { LoginComponent } from './login/login.component';
import { LogoutComponent } from './logout/logout.component';
import { UserAccountComponent } from './user-account/user-account.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { DashboardOverviewComponent } from './dashboard-overview/dashboard-overview.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { LibraryComponent } from './library/library.component';
import { RecentReadsComponent } from './recent-reads/recent-reads.component';
import { PurchaseHistoryComponent } from './purchase-history/purchase-history.component';
import { BookRecommendationsComponent } from './book-recommendations/book-recommendations.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { BookReviewsComponent } from './book-reviews/book-reviews.component';
import { AccountSettingsComponent } from './account-settings/account-settings.component';
import { OrderTrackingComponent } from './order-tracking/order-tracking.component';
import { PaymentMethodsComponent } from './payment-methods/payment-methods.component';
import { ReadingProgressComponent } from './reading-progress/reading-progress.component';
import { SubscriptionManagementComponent } from './subscription-management/subscription-management.component';
import { SocialSharingComponent } from './social-sharing/social-sharing.component';
import { HelpCenterComponent } from './help-center/help-center.component';

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,
    NavbarComponent,
    ServicesComponent,
    AboutUsComponent,
    ContactUsComponent,
    LoginComponent,
    LogoutComponent,
    UserDashboardComponent,
    DashboardOverviewComponent,
    UserProfileComponent,
    LibraryComponent,
    RecentReadsComponent,
    PurchaseHistoryComponent,
    BookRecommendationsComponent,
    WishlistComponent,
    BookReviewsComponent,
    AccountSettingsComponent,
    OrderTrackingComponent,
    PaymentMethodsComponent,
    ReadingProgressComponent,
    SubscriptionManagementComponent,
    SocialSharingComponent,
    HelpCenterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
