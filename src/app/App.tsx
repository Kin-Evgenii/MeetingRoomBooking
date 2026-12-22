import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BookingsPage } from '../modules/bookings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
