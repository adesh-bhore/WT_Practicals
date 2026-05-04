# Redux System Notifications

This React application displays system notifications while Redux manages the notification state. Users can create notifications with different types and dismiss any active notification from the UI.

## Tasks Covered

- Created a Redux store for notification state.
- Added Redux actions for adding and removing notifications.
- Implemented a reducer that updates the notification list.
- Displayed notifications through React components.
- Added dismiss buttons so users can remove notifications.

## Folder Structure

```text
31_Lab/
|-- .gitignore
|-- index.html
|-- package-lock.json
|-- package.json
|-- README.md
`-- src/
    |-- App.jsx
    |-- main.jsx
    |-- styles.css
    |-- components/
    |   |-- NotificationForm.jsx
    |   `-- NotificationList.jsx
    `-- redux/
        |-- actions.js
        |-- reducer.js
        `-- store.js
```

## Project Details

- `src/redux/actions.js` contains the `ADD_NOTIFICATION` and `REMOVE_NOTIFICATION` action creators.
- `src/redux/reducer.js` contains the notification reducer and initial notification state.
- `src/redux/store.js` creates the Redux store.
- `src/components/NotificationForm.jsx` lets users create notifications.
- `src/components/NotificationList.jsx` displays notifications and dispatches remove actions when users dismiss them.
- `src/App.jsx` combines the form and notification display.

## How to Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173/
```

If that port is already busy, Vite will automatically choose the next available port.

Build for production:

```bash
npm run build
```
