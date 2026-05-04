import { ADD_NOTIFICATION, REMOVE_NOTIFICATION } from './actions.js';

const initialState = {
  notifications: [
    {
      id: 'welcome',
      type: 'info',
      title: 'System ready',
      message: 'Redux is managing this notification state.',
      createdAt: 'Now'
    }
  ]
};

export function notificationReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [action.payload, ...state.notifications]
      };

    case REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(
          (notification) => notification.id !== action.payload
        )
      };

    default:
      return state;
  }
}
