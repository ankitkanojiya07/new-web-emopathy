import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from './router.jsx';
import { GetAppProvider } from './components/modals/GetAppContext.jsx';
import App from './App.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider>
      <GetAppProvider>
        <App />
      </GetAppProvider>
    </RouterProvider>
  </StrictMode>,
);
