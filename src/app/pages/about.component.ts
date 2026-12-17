import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-about',
  template: `
    <main class="about-page">
      <section class="about-banner">
        <img src="/about-banner.jpg" alt="Hands working with professional tools" />
      </section>

      <section class="story-section">
        <h1>Our Story</h1>
        <div class="story-grid">
          <div class="story-image">
            <img src="/about-workshop.jpg" alt="Starkwater plumbing workshop" />
          </div>
          <div class="story-copy">
            <h2>From father to son,<br />A tradition of excellence</h2>
            <p>
              Founded by Elias Stark, our company was built on a simple principle: do the job right
              the first time. Today, that principle continues to guide us as we blend time-honored
              techniques with modern standards to deliver unparalleled service. Over the decades, we
              have evolved from a single van operation to a pillar of the community, never losing
              sight of the craftsmanship that earned us your trust.
            </p>
          </div>
        </div>
      </section>

      <section class="master-section">
        <div class="master-copy">
          <h2>
            Elias Stark,<br />
            Master<br />
            Plumber
          </h2>
          <p>
            With a wrench in his hand and a commitment to his community, Elias built Starkwater from
            the ground up. His passion for quality craftsmanship and honest service remains the
            heartbeat of our company.
          </p>
        </div>
        <div class="master-image">
          <img src="/about-plumber.jpg" alt="Elias Stark, master plumber" />
        </div>
      </section>

      <section class="commitment-section">
        <h2>Our Commitment<br />To You</h2>
        <p class="commitment-intro">
          Integrity, quality, and respect are the pillars of our business. We treat every home as if
          it were our own and provide clear, upfront communication from start to finish.
        </p>
        <div class="commitment-grid">
          <article>
            <h3>INTEGRITY</h3>
            <p>
              Honest service and transparent pricing built on four decades of community trust. We
              never cut corners.
            </p>
          </article>
          <article>
            <h3>QUALITY</h3>
            <p>
              Using superior materials and time-honored techniques handed down through generations
              for repairs that endure.
            </p>
          </article>
          <article>
            <h3>RESPECT</h3>
            <p>
              Treating every home with the same care and consideration we would give our own
              families.
            </p>
          </article>
          <article>
            <h3>INTERACT</h3>
            <p>
              Upfront, clear communication from the initial consultation until the final inspection
              is complete.
            </p>
          </article>
        </div>
      </section>

      <section class="solutions-section">
        <h2>
          Enduring Plumbing Solutions Built On A<br />Foundation Of Trust And Quality Workmanship
        </h2>
        <div class="solutions-grid">
          <div class="solutions-image">
            <img src="/sol-tools.jpg" alt="Plumber joining a copper fitting" />
          </div>
          <div class="solutions-image">
            <img src="/sol-third.jpg" alt="Adjustable pipe wrench held in hand" />
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [
    `
      :host {
        --navy: #171b33;
        --orange: #f15a24;
        display: block;
      }
      .about-banner {
        height: 430px;
        overflow: hidden;
        background: #ddd;
      }
      .about-banner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .story-section {
        background: #fff;
        padding: 62px 54px 70px;
      }
      .story-section h1 {
        margin: 0 0 50px;
        font-size: 82px;
        line-height: 0.95;
        letter-spacing: -5px;
        font-weight: 500;
      }
      .story-grid {
        display: grid;
        grid-template-columns: 54% 46%;
      }
      .story-image {
        height: 560px;
        overflow: hidden;
      }
      .story-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .story-copy {
        padding: 5px 54px 0 68px;
      }
      .story-copy h2 {
        font-size: 23px;
        line-height: 1.15;
        margin: 0 0 55px;
        font-weight: 500;
      }
      .story-copy p {
        max-width: 520px;
        margin: 0;
        font-size: 18px;
        line-height: 1.45;
      }
      .master-section {
        min-height: 660px;
        display: grid;
        grid-template-columns: 50% 50%;
        background: #fff;
      }
      .master-copy {
        padding: 64px 58px;
      }
      .master-copy h2 {
        margin: 0 0 48px;
        font-size: 82px;
        line-height: 0.86;
        letter-spacing: -5px;
        font-weight: 500;
      }
      .master-copy p {
        max-width: 540px;
        font-size: 17px;
        line-height: 1.45;
      }
      .master-image {
        height: 660px;
        overflow: hidden;
      }
      .master-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .commitment-section {
        background: #fff;
        padding: 65px 42px 78px;
      }
      .commitment-section h2 {
        margin: 0 0 38px;
        font-size: 82px;
        line-height: 0.92;
        letter-spacing: -5px;
        font-weight: 500;
      }
      .commitment-intro {
        max-width: 930px;
        margin: 0 0 58px;
        font-size: 19px;
        line-height: 1.45;
      }
      .commitment-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
      }
      .commitment-grid article {
        min-height: 390px;
        padding: 30px 22px 28px;
        border-radius: 34px;
        background: var(--orange);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .commitment-grid h3 {
        margin: 0;
        font-size: 31px;
        line-height: 1;
        letter-spacing: -1px;
        font-weight: 500;
      }
      .commitment-grid p {
        max-width: 250px;
        margin: 0;
        font-size: 16px;
        line-height: 1.45;
      }
      .solutions-section {
        background: #fff;
        padding: 65px 42px 78px;
        overflow: hidden;
      }
      .solutions-section h2 {
        margin: 0 0 55px;
        text-align: center;
        font-size: 49px;
        line-height: 1;
        letter-spacing: -2.5px;
        font-weight: 500;
      }
      .solutions-grid {
        display: grid;
        grid-template-columns: 58% 42%;
        gap: 16px;
        align-items: start;
        max-width: 1080px;
        margin: 0 auto;
      }
      .solutions-image {
        height: 520px;
        overflow: hidden;
      }
      .solutions-image:last-child {
        height: 440px;
      }
      .solutions-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      @media (max-width: 900px) {
        .about-banner {
          height: 280px;
        }
        .story-section {
          padding: 50px 20px;
        }
        .story-section h1 {
          font-size: 52px;
          letter-spacing: -3px;
          margin-bottom: 35px;
        }
        .story-grid {
          grid-template-columns: 1fr;
        }
        .story-image {
          height: 360px;
        }
        .story-copy {
          padding: 35px 0;
        }
        .story-copy h2 {
          margin-bottom: 25px;
        }
        .story-copy p {
          font-size: 16px;
        }
        .master-section {
          grid-template-columns: 1fr;
        }
        .master-copy {
          padding: 55px 24px;
        }
        .master-copy h2 {
          font-size: 52px;
          letter-spacing: -3px;
        }
        .master-copy p {
          font-size: 16px;
        }
        .master-image {
          height: 420px;
        }
        .commitment-section {
          padding: 40px 20px;
        }
        .commitment-section h2 {
          font-size: 42px;
          letter-spacing: -2px;
          margin-bottom: 25px;
        }
        .commitment-intro {
          font-size: 16px;
        }
        .commitment-grid {
          grid-template-columns: 1fr;
        }
        .commitment-grid article {
          padding: 20px;
        }
        .commitment-grid h3 {
          font-size: 18px;
        }
        .commitment-grid p {
          font-size: 14px;
        }
        .solutions-section {
          padding: 45px 20px;
        }
        .solutions-section h2 {
          font-size: 34px;
          letter-spacing: -2px;
          margin-bottom: 35px;
        }
        .solutions-grid {
          grid-template-columns: 1fr;
        }
        .solutions-image,
        .solutions-image:last-child {
          height: 360px;
        }
      }
    `,
  ],
})
export class AboutComponent {}
