import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../components/button';
import { FormFieldComponent } from '../components/form-field';
import { CardComponent } from '../components/card';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ButtonComponent, FormFieldComponent, CardComponent],
  template: `
<main class="min-h-screen bg-gradient-to-br from-bg to-surface flex items-center justify-center px-4 py-12">
  <div class="w-full max-w-md">
    <!-- Logo -->
    <div class="text-center mb-8">
      <a routerLink="/" class="inline-flex items-center gap-2 hover:opacity-80 transition">
        <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">A</div>
        <span class="font-serif text-xl font-bold text-ink">ArborVest</span>
      </a>
    </div>

    <!-- Signup Form -->
    <div *ngIf="!isLogin()">
      <app-card size="large">
        <div class="text-center mb-6">
          <h1 class="text-2xl font-bold text-ink mb-2">Create your account</h1>
          <p class="text-muted text-sm">Start investing in under 3 minutes</p>
        </div>

        <form (ngSubmit)="handleSignup()" class="space-y-4">
          <app-form-field
            label="Email"
            type="email"
            placeholder="your@email.com"
            [value]="signupForm.email"
            [required]="true"
          />

          <app-form-field
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            [value]="signupForm.password"
            [required]="true"
            helper="Use uppercase, lowercase, and numbers"
          />

          <app-form-field
            label="Confirm Password"
            type="password"
            placeholder="Confirm password"
            [value]="signupForm.confirmPassword"
            [required]="true"
          />

          <div class="flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              [(ngModel)]="signupForm.termsAccepted"
              name="terms"
              class="w-5 h-5 cursor-pointer mt-1"
            />
            <label for="terms" class="text-sm text-muted cursor-pointer">
              I agree to the <a routerLink="/terms" class="text-primary hover:underline">Terms of Service</a> and
              <a routerLink="/privacy" class="text-primary hover:underline">Privacy Policy</a>
            </label>
          </div>

          <app-button variant="primary" size="md" [fullWidth]="true">Create Account</app-button>

          <p class="text-center text-muted text-sm">
            Already have an account?
            <button
              type="button"
              (click)="isLogin.set(true)"
              class="text-primary hover:underline font-semibold"
            >
              Sign in
            </button>
          </p>
        </form>

        <div class="mt-6 pt-6 border-t border-ink/10">
          <p class="text-center text-sm text-muted mb-4">Or sign up with</p>
          <div class="flex gap-3">
            <button class="flex-1 border border-ink/20 rounded-[var(--r-md)] py-2 hover:bg-surface transition text-sm">Google</button>
            <button class="flex-1 border border-ink/20 rounded-[var(--r-md)] py-2 hover:bg-surface transition text-sm">Apple</button>
          </div>
        </div>
      </app-card>
    </div>

    <!-- Login Form -->
    <div *ngIf="isLogin()">
      <app-card size="large">
        <div class="text-center mb-6">
          <h1 class="text-2xl font-bold text-ink mb-2">Sign in to your account</h1>
          <p class="text-muted text-sm">Welcome back to ArborVest</p>
        </div>

        <form (ngSubmit)="handleLogin()" class="space-y-4">
          <app-form-field
            label="Email"
            type="email"
            placeholder="your@email.com"
            [value]="loginForm.email"
            [required]="true"
          />

          <app-form-field
            label="Password"
            type="password"
            placeholder="Enter your password"
            [value]="loginForm.password"
            [required]="true"
          />

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                [(ngModel)]="loginForm.rememberMe"
                name="remember"
                class="w-4 h-4"
              />
              <span class="text-muted">Remember me</span>
            </label>
            <a href="#" class="text-primary hover:underline text-sm">Forgot password?</a>
          </div>

          <app-button variant="primary" size="md" [fullWidth]="true">Sign In</app-button>

          <p class="text-center text-muted text-sm">
            Don't have an account?
            <button
              type="button"
              (click)="isLogin.set(false)"
              class="text-primary hover:underline font-semibold"
            >
              Create one
            </button>
          </p>
        </form>

        <div class="mt-6 pt-6 border-t border-ink/10">
          <p class="text-center text-sm text-muted mb-4">Or sign in with</p>
          <div class="flex gap-3">
            <button class="flex-1 border border-ink/20 rounded-[var(--r-md)] py-2 hover:bg-surface transition text-sm">Google</button>
            <button class="flex-1 border border-ink/20 rounded-[var(--r-md)] py-2 hover:bg-surface transition text-sm">Apple</button>
          </div>
        </div>
      </app-card>
    </div>

    <!-- Footer -->
    <p class="text-center text-muted text-xs mt-6">
      Protected by enterprise-grade security • No credit card required
    </p>
  </div>
</main>
  `,
})
export class AuthPage {
  isLogin = signal(false);

  signupForm = {
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
  };

  loginForm = {
    email: '',
    password: '',
    rememberMe: false,
  };

  handleSignup() {
    if (this.signupForm.password !== this.signupForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (!this.signupForm.termsAccepted) {
      alert('You must accept the terms and conditions');
      return;
    }
    console.log('Signup:', this.signupForm);
    alert('Account created successfully!');
  }

  handleLogin() {
    console.log('Login:', this.loginForm);
    alert('Logged in successfully!');
  }
}
