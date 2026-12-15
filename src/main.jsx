import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';

// The artifact host serves a single page, so it uses hash routing.
const Router = import.meta.env.MODE === 'artifact' ? HashRouter : BrowserRouter;
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <App />
      </Router>
    </ThemeProvider>
  </React.StrictMode>
);
