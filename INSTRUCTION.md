# Age Calculator Project

Build an **Age Calculator** web application that allows users to select their birth date using a JavaScript datepicker and calculates their exact age using the **Luxon** library.

## Objective

The goal of this project is to learn how to work with third-party packages installed via **npm**, especially for date manipulation. The application should use:

- A JavaScript datepicker library (do **not** use the native HTML `<input type="date">`)
- The **Luxon** library for accurate date calculations

The application should calculate and display the user's age in **years, months, and days**.

---

## UI Reference (Image Description)

The provided mockup shows a clean, centered layout on a white background.

Layout details:

- A large heading at the top:
  - **"Age Calculator"**
- Below the heading is a label:
  - **"Enter your birth date:"**
- Under the label is a wide input field with:
  - Rounded corners
  - Black border
  - Placeholder/value formatted as `21/11/2002` (DD/MM/YYYY)
  - A calendar icon aligned to the right inside the input
- Below the input is a full-width dark gray button labeled:
  - **"Calculate"**
- After calculation, display a centered result text such as:
  - **"You are 21 years 10 months old"**
  - The numeric age (`21 years`) is bold for emphasis.
- The entire interface is horizontally centered with generous spacing between elements.
- Styling is minimal, clean, and responsive.

The UI does **not** need to match the mockup pixel-for-pixel, but it should have a similar visual hierarchy and spacing.

---

## Functional Requirements

Implement the following features:

### 1. Birth Date Input

- Use a JavaScript datepicker library installed via npm.
- Do **not** use the native HTML date picker.
- Allow users to easily select their birth date.

### 2. Age Calculation

- Use the **Luxon** library.
- Calculate the exact difference between today and the selected birth date.
- Display the age in:
  - Years
  - Months
  - Days

Example:

> You are **23 years 4 months 12 days** old.

### 3. Validation

Implement basic validation:

- Birth date is required.
- Birth date cannot be in the future.
- Invalid dates should display a user-friendly error message.

### 4. Result

- Show the calculated age on the same page after form submission.
- Hide the result before a successful calculation.
- If validation fails, do not display an incorrect result.

### 5. Styling

- Keep the UI simple, modern, and responsive.
- Center the calculator on the page.
- Use comfortable spacing and readable typography.
- Make the layout work well on both desktop and mobile devices.

---

## Technical Requirements

- Install dependencies using **npm**.
- Use a JavaScript datepicker package from npm.
- Use **Luxon** for all date calculations.
- Keep the code modular and maintainable.
- Avoid unnecessary dependencies.

---

## Suggested Project Structure

```
src/
├── components/
│ ├── AgeForm
│ ├── AgeResult
│ └── DatePicker
├── utils/
│ └── calculateAge
├── App
└── main
```

(Adjust the structure as appropriate for your chosen framework.)

---

## Expected Behavior

- User selects a birth date using the custom datepicker.
- User clicks **Calculate**.
- The application validates the input.
- Luxon calculates the exact age.
- The calculated age is displayed immediately on the page.
- Invalid input displays an appropriate error message instead of a result.

---

## Success Criteria

The project is complete when:

- A JavaScript datepicker (not the native HTML picker) is used.
- Luxon is used for all age calculations.
- Exact years, months, and days are displayed.
- Invalid input is handled gracefully.
- The UI is responsive and visually clean.
- The application behaves consistently across modern browsers.
