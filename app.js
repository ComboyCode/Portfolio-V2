const emailAddress = 'sayedeshaq.developer@gmail.com';
const copyEmailButton = document.querySelector('[data-copy-email]');
const copyFeedback = document.querySelector('[data-copy-feedback]');
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (copyEmailButton && copyFeedback) {
  copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyFeedback.textContent = 'Email copied to clipboard.';
    } catch {
      copyFeedback.textContent = `Email: ${emailAddress}`;
    }
  });
}
