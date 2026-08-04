import { Datepicker } from 'vanillajs-datepicker';
import { DateTime } from 'luxon';

const CALENDAR_ICON = `
  <svg class="calendar-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
`;

export function DatePicker({ id, onInput }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'datepicker-wrap';

  const input = document.createElement('input');
  input.id = id;
  input.className = 'date-input';
  input.type = 'text';
  input.placeholder = 'DD/MM/YYYY';
  input.autocomplete = 'off';
  input.inputmode = 'numeric';

  wrapper.innerHTML = CALENDAR_ICON;
  wrapper.insertBefore(input, wrapper.firstChild);

  const picker = new Datepicker(input, {
    format: 'dd/mm/yyyy',
    autohide: true,
    maxDate: new Date(),
    title: 'Select your birth date',
  });

  input.addEventListener('input', () => {
    picker.hide();
    onInput();
  });
  input.addEventListener('changeDate', onInput);

  function getDate() {
    const text = input.value.trim();
    if (!text) {
      return { empty: true, valid: false, date: null };
    }

    const date = DateTime.fromFormat(text, 'dd/MM/yyyy');
    if (!date.isValid) {
      return { empty: false, valid: false, date: null };
    }

    return { empty: false, valid: true, date };
  }

  return { el: wrapper, getDate };
}
