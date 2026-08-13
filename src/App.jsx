import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Topics from './pages/Topics';
import TopicDetail from './pages/TopicDetail';
import NotFound from './pages/NotFound';

export default function App() {
  const [headerLoading, setHeaderLoading] = useState(false);

  return (
    <>
      <div className="circuit-bg" aria-hidden="true"></div>
      <Header loading={headerLoading} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topic/:id" element={<TopicDetail setHeaderLoading={setHeaderLoading} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
