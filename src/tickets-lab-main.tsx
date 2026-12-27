import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { TicketLabPage } from './components/TicketLabPage.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TicketLabPage />
  </StrictMode>,
);
