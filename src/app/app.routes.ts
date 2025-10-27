import { Routes } from '@angular/router';

import { HomePage } from './pages/home.page';
import { HowItWorksPage } from './pages/how-it-works.page';
import { PortfoliosPage } from './pages/portfolios.page';
import { PortfolioDetailPage } from './pages/portfolio-detail.page';
import { LearnPage } from './pages/learn.page';
import { PricingPage } from './pages/pricing.page';
import { AboutPage } from './pages/about.page';
import { ContactPage } from './pages/contact.page';
import { DashboardPage } from './pages/dashboard.page';
import { AuthPage } from './pages/auth.page';

// misc pages
import { FaqPage, CareersPage, BlogPage, TermsPage, PrivacyPage } from './pages/misc-pages';

// additional pages
import { FundingPage } from './pages/funding.page';
import { SettingsPage } from './pages/settings.page';
import { OnboardingPage } from './pages/onboarding.page';
import { SupportPage } from './pages/support.page';
import { NotFoundPage } from './pages/not-found.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'how-it-works', component: HowItWorksPage },
  { path: 'portfolios', component: PortfoliosPage },
  { path: 'portfolios/:slug', component: PortfolioDetailPage },
  { path: 'learn', component: LearnPage },
  { path: 'pricing', component: PricingPage },
  { path: 'about', component: AboutPage },
  { path: 'contact', component: ContactPage },
  { path: 'dashboard', component: DashboardPage },
  { path: 'auth', component: AuthPage },
  { path: 'faq', component: FaqPage },
  { path: 'careers', component: CareersPage },
  { path: 'blog', component: BlogPage },
  { path: 'terms', component: TermsPage },
  { path: 'privacy', component: PrivacyPage },
  { path: 'funding', component: FundingPage },
  { path: 'settings', component: SettingsPage },
  { path: 'onboarding', component: OnboardingPage },
  { path: 'support', component: SupportPage },
  { path: '**', component: NotFoundPage }
];
