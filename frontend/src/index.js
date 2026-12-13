import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';
import 'antd/dist/reset.css';
import App from './App';
import { setupMockFallback } from './services/mockBackend';

if (process.env.REACT_APP_API_URL) {
  axios.defaults.baseURL = process.env.REACT_APP_API_URL;
}
setupMockFallback();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
