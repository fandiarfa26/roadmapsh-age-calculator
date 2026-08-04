import { AgeForm } from './components/AgeForm.js';
import { AgeResult } from './components/AgeResult.js';
import { calculateAge } from './utils/calculateAge.js';

export function App() {
  const container = document.createElement('div');
  container.className = 'app-container';

  const heading = document.createElement('h1');
  heading.textContent = 'Age Calculator';

  const result = AgeResult();

  const form = AgeForm({
    onSubmit(date) {
      if (!date) {
        result.hide();
        return;
      }
      result.render(calculateAge(date));
    },
  });

  container.append(heading, form, result.el);
  return container;
}
