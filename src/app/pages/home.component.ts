import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <main>
      <section class="hero" id="home">
        <div class="hero-copy">
          <h1>Skill That<br />Flows Through<br />Generations</h1>
          <p>
            Enduring plumbing solutions built on a foundation<br class="desktop-break" />
            of trust and quality workmanship.
          </p>
          <a class="primary-button" routerLink="/contact">REQUEST SERVICE</a>
        </div>
        <div class="hero-image">
          <img src="/hero.png" alt="Pipe wrench and orange strap on concrete" />
        </div>
      </section>

      <section class="expertise" id="services">
        <div class="section-heading">
          <h2>Our Plumbing Expertise</h2>
          <p>
            From urgent leaks to planned installations, our certified expertise<br
              class="desktop-break"
            />
            covers all your plumbing needs with precision and care.
          </p>
        </div>
        <div class="service-grid">
          <article class="service-card">
            <h3>EMERGENCY<br />REPAIRS</h3>
            <div class="card-content">
              <p>
                Rapid response for burst pipes, severe leaks, and urgent drainage failures when you
                need us most.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
          <article class="service-card">
            <h3>PIPE<br />INSTALLATION &amp;<br />REPIPING</h3>
            <div class="card-content">
              <p>
                Comprehensive repiping services using durable materials to secure your home's water
                supply for decades.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
          <article class="service-card">
            <h3>DRAIN CLEANING</h3>
            <div class="card-content">
              <p>
                Deep mechanical cleaning to clear stubborn blockages and prevent backflow in your
                kitchen or bathroom.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
          <article class="service-card">
            <h3>WATER<br />HEATER<br />SERVICES</h3>
            <div class="card-content">
              <p>
                Maintenance, repair, and new installations for tankless and standard water heating
                systems.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
          <article class="service-card">
            <h3>FIXTURE<br />INSTALLATION &amp;<br />REPAIR</h3>
            <div class="card-content">
              <p>
                Elevating your home with expert installation of faucets, sinks, toilets, and custom
                shower valves.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
          <article class="service-card">
            <h3>WHOLE-HOUSE<br />REPIPING</h3>
            <div class="card-content">
              <p>
                Upgrade your home's plumbing with confidence and lasting quality throughout your
                entire home.
              </p>
              <a routerLink="/contact">BOOK NOW</a>
            </div>
          </article>
        </div>
      </section>

      <section class="legacy-section">
        <h2>A Legacy Of<br />Lasting Repairs</h2>
        <div class="legacy-grid">
          <div class="legacy-image">
            <img src="/legacy.jpg" alt="Plumber working alongside an experienced tradesman" />
          </div>
          <div class="legacy-copy">
            <p>
              Starkwater Plumbing is more than a business; it's a family tradition. For over 40
              years, we've provided our community with dependable plumbing services, ensuring every
              pipe, faucet, and drain works flawlessly.
            </p>
            <a routerLink="/about">Read More</a>
          </div>
        </div>
      </section>

      <section class="quote-section" id="contact">
        <a class="quote-button" routerLink="/contact">GET A QUOTE</a>
        <div class="family-line">
          EST. 1978 — FAMILY OWNED &amp; OPERATED
          <span>SAN FRANCISCO, CA</span>
        </div>
      </section>
    </main>
  `,
  styles: [
    `
      :host {
        --orange: #f15a24;
        --navy: #171b33;
        --cream: #fbfbf8;
        display: block;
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
        gap: 22px;
      }
      .service-card {
        min-height: 224px;
        background: var(--orange);
        border-radius: 20px;
        padding: 28px;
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
      .legacy-section {
        background: #fff;
        padding: 70px 42px 76px;
      }
      .legacy-section h2 {
        margin: 0 0 38px;
        font-size: 78px;
        line-height: 0.98;
        letter-spacing: -5px;
        font-weight: 500;
      }
      .legacy-grid {
        display: grid;
        grid-template-columns: 58% 42%;
        align-items: start;
      }
      .legacy-image {
        height: 520px;
        overflow: hidden;
      }
      .legacy-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: grayscale(100%);
      }
      .legacy-copy {
        padding: 5px 42px 0 88px;
        color: #151625;
        font-size: 18px;
        line-height: 1.45;
      }
      .legacy-copy p {
        margin: 0 0 36px;
      }
      .legacy-copy a {
        color: #151625;
        font-size: 15px;
        text-decoration: underline;
      }
      .quote-section {
        background: var(--navy);
        color: #fff;
        padding: 60px 20px;
        text-align: center;
      }
      .quote-button {
        display: inline-block;
        width: 220px;
        height: 50px;
        border-radius: 25px;
        background: var(--orange);
        color: #111;
        text-decoration: none;
        font-size: 18px;
        line-height: 50px;
        margin-bottom: 20px;
      }
      .family-line {
        font-size: 14px;
        line-height: 1.5;
        margin-top: 10px;
      }
      @media (max-width: 900px) {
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
        .legacy-section {
          padding: 55px 20px;
        }
        .legacy-section h2 {
          font-size: 48px;
          letter-spacing: -3px;
        }
        .legacy-grid {
          grid-template-columns: 1fr;
        }
        .legacy-image {
          height: 360px;
        }
        .legacy-copy {
          padding: 35px 0 0;
          font-size: 16px;
        }
      }
    `,
  ],
})
export class HomeComponent {}
