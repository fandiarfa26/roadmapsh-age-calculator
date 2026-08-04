# Learn.md — What This Project Teaches

A small-but-real age calculator built with **Vite + vanilla JS + Luxon + vanillajs-datepicker**. It looks simple, but it teaches several transferable web-dev concepts.

---

## 1. The App Flow (what happens at runtime)

```
index.html  ── loads ──►  src/main.js  ──►  App()  ──►  renders page
                                                          │
   user picks a date ──► DatePicker (vanillajs-datepicker) ─┘
        │
   user clicks Calculate ──► AgeForm 'submit' handler
        │                       │  validateBirthDate(picker.getDate())
        │                       ▼
        │                  valid?  ──── no ──► show error, hide result
        │                       │ yes
        │                       ▼
        │              calculateAge(birthDate)   (Luxon)
        │                       │
        │                       ▼
        └──────────────► AgeResult.render({years, months, days})
```

Step by step:

1. `index.html` has one mount point `<div id="app">` and loads `/src/main.js` as an ES module.
2. `main.js` imports the datepicker's CSS + our `style.css`, calls `App()`, and appends the returned DOM node into `#app`.
3. `App()` builds the page: heading + form + (hidden) result. It wires the form's `onSubmit` callback to the age calculation.
4. The user opens the datepicker, picks a date (`vanillajs-datepicker` fills the input as `dd/mm/yyyy`), or types it manually.
5. On **Calculate**, the form's `submit` listener runs `validateBirthDate()`:
   - empty input → "Please enter your birth date."
   - unparseable text → "Please enter a valid date in DD/MM/YYYY format."
   - date in the future → "Birth date cannot be in the future."
   - any failure → show the error, hide any old result, stop.
6. If valid, `calculateAge()` computes exact years/months/days with **Luxon** and `AgeResult.render()` shows `You are **23 years 8 months 14 days** old.`
7. Any time the user edits the input again, the stale error/result are cleared so they always re-submit.

---

## 2. Project Structure

```
index.html                 entry HTML + mount point
src/
├── main.js                bootstrap: import CSS, mount App
├── App.js                 composes the page, owns the result state
├── style.css              all styling
├── components/
│   ├── DatePicker.js      wraps a text input + the datepicker lib
│   ├── AgeForm.js         form, validation, submit handling
│   └── AgeResult.js       renders / hides the result line
└── utils/
    └── calculateAge.js    pure logic: age math + validation
```

Components are **factory functions** that create DOM elements and return a small object (`{ el, render, hide, getDate }`). No framework, no global state — each piece owns its part of the DOM and exposes only what others need.

---

## 3. Code Walkthrough

### `src/utils/calculateAge.js` — the "pure" logic (most important file)

```js
export function calculateAge(birthDate) {
  const today = DateTime.now().startOf('day');
  let years = today.year - birthDate.year;
  let months = today.month - birthDate.month;
  let days = today.day - birthDate.day;

  if (days < 0) {          // e.g. today = 04 Aug, born 21 Nov
    months -= 1;           // borrow 1 month
    days += today.minus({ months: 1 }).daysInMonth;  // days in July = 31
  }
  if (months < 0) {        // now months negative? borrow a year
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}
```

Why this is clever: naive subtraction gives wrong ages (e.g. `2026 - 2002 = 24`). The trick is **borrowing** — when days are negative, borrow one month; when months go negative, borrow a year. `daysInMonth` comes from Luxon so leap years are handled automatically. The function is *pure* (input in → result out, no DOM), which makes it easy to reason about and unit-test.

### `src/components/DatePicker.js` — integrating a third-party lib

- Imports `Datepicker` from the npm package and constructs it on a plain `<input type="text">`. That's how you use **any** JS datepicker: you give it an input, it shows a dropdown and writes formatted values back.
- Options: `format: 'dd/mm/yyyy'` (matches the `DD/MM/YYYY` placeholder), `autohide: true`, `maxDate: new Date()` (future dates can't even be picked).
- `getDate()` parses the raw input text with Luxon's `DateTime.fromFormat(text, 'dd/MM/yyyy')` and returns a discriminated object `{ empty, valid, date }` so the form knows *why* something failed.
- The `input` listener calls `picker.hide()` as soon as the user types — otherwise the dropdown stays open and physically **covers the Calculate button** (a real bug found during testing).

### `src/components/AgeForm.js` — validation + submit

- `form.noValidate = true` disables native browser validation so *our* logic owns the errors.
- `event.preventDefault()` stops the page reloading on submit.
- The `onSubmit(date)` callback is injected by `App` — the form doesn't know about rendering results. That's **dependency injection / inverted control**.
- Error element uses `role="alert"` (accessibility: screen readers announce it) and `hidden` toggling instead of creating/destroying DOM.

### `src/components/AgeResult.js` — rendering

- Starts hidden (`container.hidden = true`) until the first successful calculation — matches the "hide result until success" requirement.
- `pluralize()` handles singular/plural so you get `1 year` but `2 years`.
- Only the *numeric age* is wrapped in `<strong>` for the bold emphasis, matching the mockup.

### `src/App.js` — composition root

`App` creates the heading, the result, and the form, then glues them: the form's `onSubmit` either hides the result (`null` date) or renders `calculateAge(date)`. This is the single place that decides how components interact.

### `src/style.css` — layout & design decisions

- `body { display: flex; align-items: center; justify-content: center; }` centers the card on any screen.
- `.datepicker-wrap { position: relative; }` + an absolutely-positioned `.calendar-icon` = icon inside the input on the right.
- `.btn-calculate` is full-width dark gray (`#323f4b`), rounded (`10px`), and has `:hover`/`:focus-visible` states.
- `@media (max-width: 480px)` shrinks the heading/result for phones.
- The datepicker's own CSS is imported, then **overridden** to match the app's look (`.datepicker-picker` radius/shadow, selected-day color).

### `package.json` — npm as a build tool

- `"type": "module"` makes every `.js` file an ES module (`import`/`export`).
- `dependencies` (Luxon, datepicker) ship to production; `devDependencies` (Vite) are only for building/serving.
- Scripts: `npm run dev` (server + hot reload), `npm run build` (production bundle), `npm run preview` (serve the built files).

---

## 4. Key Takeaways / What You Learn

1. **Use a library instead of re-inventing the wheel.** Dates are hard (timezones, leap years, month lengths) — that's exactly why the task forces Luxon instead of `new Date()` arithmetic.
2. **`npm` is a package manager *and* build tool.** `npm install` brings in code; Vite turns ES modules + npm packages into a fast dev server and a tiny production bundle.
3. **Do the math in a pure, testable function.** `calculateAge()` has zero DOM code, so it can be verified in isolation (and the "borrowing" technique is a reusable pattern for any date-difference logic).
4. **Component factories instead of frameworks.** Each component is a function that owns its DOM node and exposes a minimal API — you learn the DOM patterns that React/Vue hide from you (createElement, append, listeners, factory functions).
5. **Owning your validation.** `noValidate` + custom error messages gives full control, and a discriminated return value (`{ empty, valid, date }`) makes failure reasons explicit.
6. **User feedback loop.** Hide results until success, clear stale errors on new input, use `role="alert"` for screen readers, `aria-hidden`/`hidden` instead of deleting nodes.
7. **Integrating third-party widgets has real gotchas.** The datepicker dropdown *overlays* nearby UI — shipping without testing would leave the Calculate button unclickable while the picker is open. Test real user flows, not just happy paths.
8. **Conditional rendering = toggling `hidden`.** No need to rebuild DOM on every submit; show/hide a node and update its text.
9. **Accessibility from the start:** `label htmlFor`, `role="alert"`, `focus-visible` outlines, and visible `:hover` states are small but meaningful.
10. **ES modules make the codebase navigable.** Imports/exports show exactly where each piece lives — a habit that scales to much bigger apps.
