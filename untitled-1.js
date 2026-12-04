const form = document.getElementById('mini-form');
const answer = document.getElementById('answer');
const contact = document.getElementById('contact');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const isUnchecked = !answer.checked;
  const isContactEmpty = contact.value.trim() === '';

  if (isUnchecked && isContactEmpty) {
    feedback.textContent = 'Please agree to the safety rules and provide an emergency contact.';
    answer.focus();
    return;
  } else if (isUnchecked) {
    feedback.textContent = 'Please agree to the safety rules before continuing.';
    answer.focus();
    return;
  } else if (isContactEmpty) {
    feedback.textContent = 'Please provide an emergency contact.';
    contact.focus();
    return;
  }

  feedback.textContent = 'Thank you for agreeing to the safety rules.';
});
