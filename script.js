// This demo makes no network requests and uses no browser storage.
const form = document.querySelector('#quote-form');
const fields = document.querySelector('#quote-fields');
const status = document.querySelector('#form-status');
const nameInput = document.querySelector('#name');

nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
form.addEventListener('input', () => { status.textContent = ''; });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  // Required alone permits spaces, so check the trimmed name as well.
  nameInput.setCustomValidity(nameInput.value.trim() ? '' : 'Please enter a name, not just spaces.');
  if (!form.reportValidity()) return;
  status.textContent = 'Demo complete! Your request passed validation. Nothing was sent or saved, and no booking was made.';
  form.reset();
});

// Stay disabled if JavaScript cannot install the local submit handler.
fields.disabled = false;
