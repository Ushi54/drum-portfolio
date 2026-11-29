import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { HomeScreenGuide } from './HomeScreenGuide';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HomeScreenGuide />
  </StrictMode>,
);
