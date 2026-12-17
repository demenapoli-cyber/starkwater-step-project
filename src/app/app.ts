import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Starkwater Plumbing home">
        <span class="brand-mark"><span></span></span>
        <span class="brand-name">STARKWATER<br /><b>PLUMBING</b></span>
      </a>

      <a class="header-service" routerLink="/contact">REQUEST SERVICE</a>

      <nav class="main-nav" aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          >Home</a
        >
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/contact" routerLinkActive="active">Contact</a>
      </nav>
    </header>

    <router-outlet></router-outlet>

    <footer class="site-footer">
      <div class="footer-wordmark">STARKWATER</div>
      <div class="footer-grid">
        <a class="footer-brand" routerLink="/">
          <span class="brand-mark light"><span></span></span>
          <span class="brand-name">STARKWATER<br /><b>PLUMBING</b></span>
        </a>
        <div>
          <h4>ADDRESS</h4>
          <p>500 Terry Francine St<br />San Francisco, CA 94158</p>
        </div>
        <div>
          <h4>CONTACT</h4>
          <p>Tel: 123-456-7890<br />Email: info@mysite.com</p>
        </div>
        <div>
          <h4>HOURS</h4>
          <p>Mon – Fri: 8:00am – 6:00pm<br />24/7 Emergency Service</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="legal">
          <a href="#">Accessibility Statement</a><a href="#">Privacy Policy</a>
        </div>
        <p>© 2035 by Starkwater Plumbing.<br />Powered and secured by Wix</p>
      </div>
    </footer>
  `,
  styles: [
    `
      :host {
        --orange: #f15a24;
        --navy: #171b33;
        --ink: #070814;
        --cream: #fbfbf8;
        display: block;
      }
      .site-header {
        height: 84px;
        background: var(--orange);
        display: flex;
        align-items: center;
        position: relative;
        padding: 0 44px 0 58px;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 7px;
        color: #0d0d0d;
        text-decoration: none;
      }
      .brand-mark {
        width: 30px;
        height: 30px;
        border: 3px solid #0d0d0d;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .brand-mark span {
        width: 8px;
        height: 8px;
        border: 2px solid #0d0d0d;
        border-radius: 50%;
        position: relative;
      }
      .brand-mark span:before {
        content: '';
        position: absolute;
        width: 12px;
        height: 3px;
        background: #0d0d0d;
        left: -14px;
        top: 1px;
      }
      .brand-name {
        font-size: 14px;
        line-height: 0.82;
        letter-spacing: -0.5px;
        font-weight: 900;
      }
      .brand-name b {
        font-size: 13px;
      }
      .header-service {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 0;
        width: 290px;
        height: 65px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--navy);
        color: var(--orange);
        text-decoration: none;
        border-radius: 0 0 24px 24px;
        font-size: 20px;
        letter-spacing: -0.5px;
      }
      .main-nav {
        margin-left: auto;
        display: flex;
        gap: 38px;
      }
      .main-nav a {
        color: #111;
        text-decoration: none;
        font-size: 15px;
      }
      .main-nav .active {
        text-decoration: underline;
      }

      .hero {
        height: 710px;
        display: grid;
        grid-template-columns: 49.2% 50.8%;
        background: var(--cream);
      }
      .hero-copy {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        padding: 112px 0 0 58px;
      }
      .hero h1 {
        margin: 0;
        font-size: 70px;
        line-height: 0.95;
        letter-spacing: -4.5px;
        font-weight: 900;
      }
      .hero-copy p {
        margin: 39px 0 35px;
        font-size: 18px;
        line-height: 1.45;
      }
      .primary-button {
        width: 344px;
        height: 52px;
        border-radius: 28px;
        background: var(--orange);
        color: #111;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        font-size: 19px;
      }
      .hero-image {
        overflow: hidden;
      }
      .hero-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }

      .expertise {
        background: #fff;
        padding: 70px 42px 76px;
      }
      .section-heading {
        padding: 0 18px 120px;
      }
      .section-heading h2 {
        font-size: 78px;
        line-height: 1;
        letter-spacing: -5px;
        margin: 0 0 38px;
        font-weight: 500;
      }
      .section-heading p {
        margin: 0;
        font-size: 18px;
        line-height: 1.45;
      }
      .service-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 22px 22px;
      }
      .service-card {
        min-height: 224px;
        background: var(--orange);
        border-radius: 20px;
        padding: 28px 28px 22px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .service-card h3 {
        font-size: 31px;
        line-height: 0.91;
        letter-spacing: -1.8px;
        margin: 0;
        font-weight: 500;
      }
      .card-content p {
        font-size: 14px;
        line-height: 1.35;
        min-height: 58px;
      }
      .card-content a {
        display: flex;
        width: 210px;
        height: 45px;
        border-radius: 24px;
        background: var(--navy);
        color: var(--orange);
        justify-content: center;
        align-items: center;
        text-decoration: none;
        font-size: 16px;
      }

      .quote-section {
        height: 630px;
        background: var(--navy);
        border-top: 1px solid #31365a;
        position: relative;
      }
      .quote-button {
        position: absolute;
        top: -24px;
        left: 50%;
        transform: translateX(-50%);
        width: 253px;
        height: 42px;
        border-radius: 24px;
        background: var(--orange);
        color: #111;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        font-size: 18px;
      }
      .family-line {
        height: 96px;
        border-top: 1px solid #31365a;
        border-bottom: 1px solid #31365a;
        margin-top: 90px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 58px;
        color: #111;
        background: var(--orange);
        font-size: 24px;
        letter-spacing: 3px;
      }
      .family-line span {
        position: absolute;
        left: 50%;
        color: #fff;
        font-size: 17px;
        letter-spacing: 1px;
      }
      .footer-wordmark {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        text-align: center;
        top: 210px;
        color: #fff;
        font-size: 160px;
        line-height: 1;
        letter-spacing: -8px;
        font-weight: 900;
      }

      .site-footer {
        height: 510px;
        background: #000;
        color: #fff;
        position: relative;
        padding: 0 58px;
      }
      .footer-wordmark {
        top: 25px;
      }
      .footer-grid {
        position: absolute;
        left: 58px;
        right: 58px;
        top: 220px;
        display: grid;
        grid-template-columns: 1.2fr 1fr 1.1fr 0.8fr;
        align-items: start;
      }
      .footer-brand {
        display: flex;
        gap: 8px;
        align-items: center;
        color: #fff;
        text-decoration: none;
      }
      .brand-mark.light {
        border-color: #fff;
        width: 38px;
        height: 38px;
      }
      .brand-mark.light span {
        border-color: #fff;
      }
      .brand-mark.light span:before {
        background: #fff;
      }
      .footer-grid h4 {
        margin: 0 0 25px;
        font-size: 18px;
        letter-spacing: 1px;
      }
      .footer-grid p {
        margin: 0;
        line-height: 1.35;
        font-size: 14px;
      }
      .footer-bottom {
        position: absolute;
        bottom: 0;
        left: 58px;
        right: 58px;
        height: 88px;
        border-top: 1px solid #31365a;
        display: flex;
        justify-content: flex-end;
        align-items: flex-start;
        padding-top: 26px;
        font-size: 12px;
      }
      .footer-bottom p {
        margin: 0;
        text-align: left;
        width: 260px;
      }
      .legal {
        margin-right: auto;
        display: flex;
        gap: 90px;
      }
      .legal a {
        color: #fff;
        text-decoration: none;
      }

      @media (max-width: 900px) {
        .site-header {
          height: 76px;
          padding: 0 18px;
        }
        .header-service {
          width: 170px;
          height: 58px;
          font-size: 14px;
        }
        .brand-name {
          font-size: 11px;
        }
        .brand-mark {
          width: 24px;
          height: 24px;
        }
        .main-nav {
          gap: 14px;
        }
        .main-nav a {
          font-size: 13px;
        }
        .hero {
          height: auto;
          grid-template-columns: 1fr;
        }
        .hero-copy {
          padding: 55px 24px 48px;
        }
        .hero h1 {
          font-size: 48px;
          letter-spacing: -3px;
        }
        .hero-copy p {
          font-size: 16px;
        }
        .desktop-break {
          display: none;
        }
        .primary-button {
          width: 260px;
        }
        .hero-image {
          height: 430px;
        }
        .expertise {
          padding: 55px 20px;
        }
        .section-heading {
          padding: 0 0 55px;
        }
        .section-heading h2 {
          font-size: 48px;
          letter-spacing: -3px;
        }
        .service-grid {
          grid-template-columns: 1fr;
        }
        .service-card {
          min-height: 210px;
        }
        .quote-section {
          height: 440px;
        }
        .family-line {
          margin-top: 75px;
          height: 82px;
          padding-right: 20px;
          font-size: 14px;
        }
        .family-line span {
          display: none;
        }
        .site-footer {
          height: 560px;
          padding: 0 20px;
        }
        .footer-wordmark {
          font-size: 58px;
          top: 48px;
          letter-spacing: -4px;
        }
        .footer-grid {
          left: 20px;
          right: 20px;
          top: 150px;
          grid-template-columns: 1fr 1fr;
          gap: 35px 20px;
        }
        .footer-bottom {
          left: 20px;
          right: 20px;
          height: 95px;
        }
        .legal {
          display: none;
        }
      }
    `,
  ],
})
export class App {}
