const pluralize = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'}`;

export function AgeResult() {
  const container = document.createElement('div');
  container.className = 'age-result';
  container.hidden = true;

  const text = document.createElement('p');
  text.className = 'age-result-text';
  container.appendChild(text);

  function render({ years, months, days }) {
    text.innerHTML =
      `You are <strong>${pluralize(years, 'year')} ` +
      `${pluralize(months, 'month')} ${pluralize(days, 'day')}</strong> old.`;
    container.hidden = false;
  }

  function hide() {
    container.hidden = true;
  }

  return { el: container, render, hide };
}
