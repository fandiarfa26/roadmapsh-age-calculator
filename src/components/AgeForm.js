import { DatePicker } from './DatePicker.js';
import { validateBirthDate } from '../utils/calculateAge.js';

export function AgeForm({ onSubmit }) {
  const form = document.createElement('form');
  form.className = 'age-form';
  form.noValidate = true;

  const label = document.createElement('label');
  label.className = 'form-label';
  label.htmlFor = 'birth-date';
  label.textContent = 'Enter your birth date:';

  const picker = DatePicker({ id: 'birth-date', onInput: reset });

  const error = document.createElement('p');
  error.className = 'form-error';
  error.setAttribute('role', 'alert');
  error.hidden = true;

  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'btn-calculate';
  button.textContent = 'Calculate';

  form.append(label, picker.el, error, button);

  function reset() {
    error.hidden = true;
    onSubmit(null);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = validateBirthDate(picker.getDate());
    if (message) {
      error.textContent = message;
      error.hidden = false;
      onSubmit(null);
      return;
    }

    error.hidden = true;
    onSubmit(picker.getDate().date);
  });

  return form;
}
