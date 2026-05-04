# 29 Lab Project

## Project Title

Real-Time Digital Clock

## Aim

To create a React application that displays the current time in real time and allows the user to start or stop the clock.

## Technologies Used

- React
- Vite
- JavaScript
- HTML
- CSS

## Project Description

This project is a simple digital clock web application. It shows the current time in `HH:MM:SS` format and updates every second while the clock is running. A button is provided to stop the clock and start it again.

## Features

- Displays live current time
- Updates every second
- Start and stop clock functionality
- Responsive centered layout
- Clean user interface using CSS

## Folder Structure

```text
29_Lab/
├── index.html
├── package.json
├── package-lock.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
└── dist/
```

## How to Run

1. Open the project folder:

```bash
cd 29_Lab
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal.

## Main Logic

- `useState` stores the current time and running state.
- `useEffect` starts an interval when the clock is running.
- `clearInterval` removes the timer when the clock is stopped or the component updates.
- `toLocaleTimeString` formats the time in 24-hour format.

## Output

The application displays a real-time digital clock with a button to stop or start the time updates.
