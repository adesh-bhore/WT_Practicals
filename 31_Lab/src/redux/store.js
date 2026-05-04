import { createStore } from 'redux';
import { notificationReducer } from './reducer.js';

export const store = createStore(
  notificationReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
