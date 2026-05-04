import { useDispatch, useSelector } from 'react-redux';
import { removeNotification } from '../redux/actions.js';

const typeLabels = {
  info: 'Info',
  success: 'Success',
  warning: 'Warning',
  error: 'Error'
};

export default function NotificationList() {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications);

  if (notifications.length === 0) {
    return (
      <section className="notification-panel empty-panel">
        <h2>Notifications</h2>
        <p>No active system notifications.</p>
      </section>
    );
  }

  return (
    <section className="notification-panel">
      <div className="panel-heading">
        <div>
          <h2>Notifications</h2>
          <p>{notifications.length} active message(s)</p>
        </div>
      </div>

      <div className="notification-stack">
        {notifications.map((notification) => (
          <article
            className={`notification-card ${notification.type}`}
            key={notification.id}
          >
            <div className="notification-content">
              <div className="notification-topline">
                <span>{typeLabels[notification.type]}</span>
                <time>{notification.createdAt}</time>
              </div>
              <h3>{notification.title}</h3>
              <p>{notification.message}</p>
            </div>

            <button
              className="dismiss-button"
              type="button"
              onClick={() => dispatch(removeNotification(notification.id))}
              aria-label={`Dismiss ${notification.title}`}
            >
              x
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
