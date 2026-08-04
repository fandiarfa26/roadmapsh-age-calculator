<div align="center">

# Age Calculator

*Calculate your exact age in years, months, and days*

[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![Vite](https://img.shields.io/badge/build-Vite-646CFF?style=flat-square)](https://vitejs.dev)
[![Luxon](https://img.shields.io/badge/dates-Luxon-2C2C2C?style=flat-square)](https://moment.github.io/luxon/)
[![Roadmap.sh](https://img.shields.io/badge/Project-Roadmap.sh-4B9AF5?style=flat-square)](https://roadmap.sh/projects/age-calculator)

</div>

A minimal web application that lets you pick your birth date with a JavaScript datepicker and computes your exact age using [Luxon](https://moment.github.io/luxon/). Built as a practice project from the [Roadmap.sh Frontend roadmap](https://roadmap.sh/projects/age-calculator) to learn how to work with third-party packages installed via npm.

## Features

- 🗓️ **Custom datepicker** — a real JavaScript datepicker library (`vanillajs-datepicker`), not the native HTML date input
- ⚡ **Luxon-powered math** — exact age in years, months, and days, with correct handling of month lengths and leap years
- 🛡️ **Input validation** — friendly error messages for empty, invalid, and future dates
- ♿ **Accessible & responsive** — keyboard-friendly, screen-reader alerts, works on desktop and mobile
- 🧩 **Modular code** — small component factories, no framework required

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18+ and npm

### Installation

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

`build` outputs an optimized bundle to `dist/`; `preview` serves it locally.

## Usage

1. Click the input (or type a date) to open the datepicker and select your birth date.
2. Click **Calculate**.
3. Your age is shown immediately, e.g. **You are 23 years 8 months 14 days old.**

> [!TIP]
> Dates are parsed in `DD/MM/YYYY` format. Future dates are rejected with a validation error.

## How the age is calculated

The calculation in `src/utils/calculateAge.js` starts with a naive subtraction of today's date from the birth date, then applies a **borrowing** technique to correct the result:

```js
if (days < 0) {        // e.g. born on the 21st but today is the 4th
  months -= 1;         // borrow one month
  days += today.minus({ months: 1 }).daysInMonth;
}
if (months < 0) {      // e.g. born in November but it's currently August
  years -= 1;
  months += 12;
}
```

Luxon provides `daysInMonth` and leap-year handling, so the math stays exact without hand-rolled date logic.

## Project Structure

```
.
├── index.html                  # Entry HTML with mount point
└── src/
    ├── main.js                 # Bootstrap: import CSS, mount App
    ├── App.js                  # Composes heading, form, and result
    ├── style.css               # All styling
    ├── components/
    │   ├── DatePicker.js       # Text input + datepicker library
    │   ├── AgeForm.js          # Form, validation, submit handling
    │   └── AgeResult.js        # Renders/hides the result line
    └── utils/
        └── calculateAge.js     # Pure age math + validation logic
```

## Tech Stack

| Layer      | Choice                  |
| ---------- | ----------------------- |
| Bundler    | [Vite](https://vitejs.dev) |
| Language   | Vanilla JavaScript (ES modules) |
| Date math  | [Luxon](https://moment.github.io/luxon/) |
| Datepicker | [vanillajs-datepicker](https://github.com/mymth/vanillajs-datepicker) |
| Styling    | Plain CSS               |

## Roadmap.sh

This project is an implementation of the [Age Calculator](https://roadmap.sh/projects/age-calculator) project from the [Frontend Roadmap](https://roadmap.sh/frontend). It focuses on installing and using npm packages for date manipulation instead of relying on the native date input.
