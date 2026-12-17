import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-contact',
  template: `
    <main class="contact-page">
      <section class="contact-banner">
        <img src="/contact-hero.png" alt="White corrugated plumbing pipes" />
        <div class="banner-copy">
          <h1>Let's Solve Your<br />Plumbing Problems</h1>
          <p>
            Reach out today for a consultation or to schedule a service.<br />We're here to help.
          </p>
        </div>
      </section>

      <section class="form-area">
        <form class="service-form" (submit)="onSubmit($event)">
          <h2>GET IN TOUCH</h2>
          <div class="field-grid">
            <label>First name *<input name="firstName" type="text" required /></label>
            <label>Last name *<input name="lastName" type="text" required /></label>
            <label>Phone number *<input name="phone" type="tel" required /></label>
            <label>Email *<input name="email" type="email" required /></label>
            <label class="service-field"
              >Services
              <select name="service" required>
                <option value="" selected>Select a service</option>
                <option>Emergency Repairs</option>
                <option>Pipe Installation &amp; Repiping</option>
                <option>Drain Cleaning</option>
                <option>Water Heater Services</option>
                <option>Fixture Installation &amp; Repair</option>
                <option>Whole-House Repiping</option>
              </select>
            </label>
          </div>
          <button type="submit">Request Call</button>
          @if (submitted) {
            <p class="success-message">Thank you. We’ll contact you shortly.</p>
          }
        </form>
      </section>
    </main>
  `,
  styles: [
    `
      :host {
        --orange: #f15a24;
        --navy: #171b33;
        display: block;
      }
      .contact-banner {
        height: 470px;
        position: relative;
        overflow: hidden;
        background: #ddd;
      }
      .contact-banner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .banner-copy {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #111;
      }
      .banner-copy h1 {
        margin: 0;
        font-size: 82px;
        line-height: 0.92;
        letter-spacing: -5px;
        font-weight: 900;
      }
      .banner-copy p {
        margin: 48px 0 0;
        font-size: 19px;
        line-height: 1.4;
      }
      .form-area {
        min-height: 700px;
        background: #fff;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding: 62px 20px 90px;
      }
      .service-form {
        width: 675px;
        min-height: 460px;
        padding: 30px 38px 28px;
        border-radius: 34px;
        background: var(--orange);
      }
      .service-form h2 {
        margin: 0 0 28px;
        text-align: center;
        font-size: 28px;
        font-weight: 500;
        letter-spacing: -1px;
      }
      .field-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px 28px;
      }
      .field-grid label {
        display: block;
        font-size: 18px;
      }
      .field-grid input,
      .field-grid select {
        width: 100%;
        height: 52px;
        margin-top: 8px;
        border: 0;
        border-bottom: 1px solid rgba(17, 17, 17, 0.25);
        border-radius: 0;
        background: transparent;
        color: #111;
        font: inherit;
        outline: none;
      }
      .field-grid input:focus,
      .field-grid select:focus {
        border-bottom: 2px solid var(--navy);
      }
      .service-field {
        grid-column: 1 / -1;
      }
      .service-form button {
        width: 100%;
        height: 44px;
        margin-top: 20px;
        border: 0;
        border-radius: 24px;
        background: var(--navy);
        color: var(--orange);
        font-size: 15px;
        cursor: pointer;
      }
      .success-message {
        text-align: center;
        margin: 12px 0 0;
        font-size: 14px;
      }
      @media (max-width: 900px) {
        .contact-banner {
          height: 390px;
        }
        .banner-copy h1 {
          font-size: 48px;
          letter-spacing: -3px;
        }
        .banner-copy p {
          margin-top: 28px;
          font-size: 16px;
          padding: 0 20px;
        }
        .form-area {
          min-height: 620px;
          padding: 45px 16px;
        }
        .service-form {
          width: 100%;
          min-height: 520px;
          padding: 28px 20px;
        }
        .field-grid {
          grid-template-columns: 1fr;
        }
        .service-field {
          grid-column: auto;
        }
        .field-grid label {
          font-size: 16px;
        }
      }
    `,
  ],
})
export class ContactComponent {
  submitted = false;

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    this.submitted = true;
  }
}
