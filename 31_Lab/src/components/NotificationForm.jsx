import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../redux/actions.js';

const notificationTypes = ['info', 'success', 'warning', 'error'];

const sampleMessages = {
  info: {
    title: 'System update',
    message: 'A background sync has completed successfully.'
  },
  success: {
    title: 'Backup complete',
    message: 'Your latest files were backed up to the system.'
  },
  warning: {
    title: 'Storage warning',
    message: 'Available disk space is running low.'
  },
  error: {
    title: 'Connection failed',
    message: 'The server could not be reached. Please try again.'
  }
};

export default function NotificationForm() {
  const dispatch = useDispatch();
  const [type, setType] = useState('info');
  const [title, setTitle] = useState(sampleMessages.info.title);
  const [message, setMessage] = useState(sampleMessages.info.message);

  function handleTypeChange(nextType) {
    setType(nextType);
    setTitle(sampleMessages[nextType].title);
    setMessage(sampleMessages[nextType].message);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !message.trim()) {
      return;
    }

    dispatch(
      addNotification({
        type,
        title: title.trim(),
        message: message.trim()
      })
    );
  }

  return (
    <form className="notification-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="notification-type">Notification Type</label>
        <select
          id="notification-type"
          value={type}
          onChange={(event) => handleTypeChange(event.target.value)}
        >
          {notificationTypes.map((notificationType) => (
            <option key={notificationType} value={notificationType}>
              {notificationType}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="notification-title">Title</label>
        <input
          id="notification-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter notification title"
        />
      </div>

      <div>
        <label htmlFor="notification-message">Message</label>
        <textarea
          id="notification-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Enter notification message"
          rows="4"
        />
      </div>

      <button type="submit">Add Notification</button>
    </form>
  );
}
