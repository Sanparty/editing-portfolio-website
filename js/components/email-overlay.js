// js/components/email-overlay.js

const EMAILJS_CONFIG = {
  publicKey: "EVwDPvs94HElj1O62",
  serviceId: "jman_web",
  templateId: "template_e28bu7j",
};

const EMAIL_OVERLAY_HTML = `
  <div id="myEmail" class="email_overlay fadeInUp-animation">
    <div class="email_overlay-content">
      <a href="javascript:void(0)" class="closebtn_email" onclick="closeEmail()">×</a>
      <form id="contact-form" class="contact-form">
        <fieldset id="fieldset-contact">
          <legend>Contact Information</legend>
          <label class="standard-label" for="contact-name">Name:</label>
          <input
            type="text"
            id="contact-name"
            name="lastName"
            minlength="5"
            required
          />
          <label class="standard-label" for="contact-email">E-mail:</label>
          <input
            type="email"
            id="contact-email"
            name="emailAddress"
            required
          />
        </fieldset>
        <fieldset id="fieldset-message">
          <legend>Message</legend>
          <textarea
            maxlength="240"
            id="contact-message"
            name="comment"
            required
            rows="5"
            cols="30"
          ></textarea>
        </fieldset>
        <input
          type="submit"
          id="send-message"
          aria-label="Send Message"
          value="Send Message"
        />
      </form>
      <div id="result_good" class="nodisplay">
        Your message has been received. Thanks for contacting me.
      </div>
      <div id="result_bad" class="nodisplay">
        Sorry, your message did not send correctly. Please try again later.
      </div>
    </div>
  </div>
`;

function initEmailOverlay() {
  // Prevent duplicate injection if script is included twice
  if (!document.getElementById("myEmail")) {
    document.body.insertAdjacentHTML("afterbegin", EMAIL_OVERLAY_HTML);
  }

  // Initialize EmailJS (loaded via CDN script in <head>)
  if (window.emailjs) {
    window.emailjs.init({
      publicKey: EMAILJS_CONFIG.publicKey,
    });
  } else {
    console.error(
      "EmailJS SDK not found. Make sure the CDN script is in <head>.",
    );
    return;
  }

  const form = document.getElementById("contact-form");
  const resultGood = document.getElementById("result_good");
  const resultBad = document.getElementById("result_bad");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Hide previous status messages before sending
      resultGood.classList.add("nodisplay");
      resultBad.classList.add("nodisplay");

      window.emailjs
        .sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, this)
        .then(
          () => {
            console.log("SUCCESS!");
            resultGood.classList.remove("nodisplay");
            form.reset();
          },
          (error) => {
            console.log("FAILED...", error);
            resultBad.classList.remove("nodisplay");
          },
        );
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initEmailOverlay);
} else {
  initEmailOverlay();
}
