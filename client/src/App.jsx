import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { WebsiteProvider } from './context/WebsiteContext';
import AppRoutes from './routes/AppRoutes';

const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <WebsiteProvider>
          <AppRoutes />
        </WebsiteProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
