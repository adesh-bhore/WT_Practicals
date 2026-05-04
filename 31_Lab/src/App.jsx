import NotificationForm from './components/NotificationForm.jsx';
import NotificationList from './components/NotificationList.jsx';

export default function App() {
  return (
    <main className="app-shell">
      <section className="intro-section">
        <p className="eyebrow">React + Redux</p>
        <h1>System Notification Center</h1>
        <p>
          Add, view, and dismiss system notifications while Redux keeps the
          notification state predictable.
        </p>
      </section>

      <section className="workspace-grid">
        <div className="compose-panel">
          <h2>Create Notification</h2>
          <NotificationForm />
        </div>

        <NotificationList />
      </section>
    </main>
  );
}
