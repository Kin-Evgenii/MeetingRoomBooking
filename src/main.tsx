import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/App'
import {worker} from "./modules/bookings/mocks/browser.ts";


async function startBookingApp() {
    await worker.start();

    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <App />
        </StrictMode>,
    )
}

void startBookingApp()
