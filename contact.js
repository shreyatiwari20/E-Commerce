// select the form
const contactForm = document.querySelector('.contact-form');

// create a feedback element just once
let feedback = document.createElement('p');
feedback.className = 'form-feedback';
contactForm.appendChild(feedback);

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // grab the values
  const name  = this.querySelector('input[type="text"]').value.trim();
  const email = this.querySelector('input[type="email"]').value.trim();
  // the 2nd text input is subject
  const subject = this.querySelectorAll('input[type="text"]')[1].value.trim();
  const message = this.querySelector('textarea').value.trim();

  if (!name || !email || !subject || !message) {
    feedback.textContent = 'Please fill in all fields.';
    feedback.style.color = '#c00';  // red for error
    return;
  }

  const toAddress  = 'your-email@example.com';
  const mailSubject = encodeURIComponent(subject);
  const mailBody    = encodeURIComponent(
    `Name: ${name}\nReply-to: ${email}\n\n${message}`
  );

  // trigger mail client
  window.location.href = 
    `mailto:${toAddress}?subject=${mailSubject}&body=${mailBody}`;

  // reset form
  this.reset();

  // show success
  feedback.textContent = 'Mail sent successfully!';
  feedback.style.color   = '#2a7f2a';  // green

  // clear message after 5s
  setTimeout(() => feedback.textContent = '', 5000);
});
