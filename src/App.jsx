import { Routes, Route } from 'react-router-dom';

import Header from './component/header/Header';
import MainSection from './component/mainSection/MainSection';
import Footer from './component/footer/Footer';
import Payment from './pages/Payment';

export default function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<MainSection />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
      <Footer />
    </div>
  );
}
