import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Leaderboard from './pages/Leaderboard';
import Results from './pages/Results';
import Groups from './pages/Groups';
import Participants from './pages/Participants';
import Posters from './pages/Posters';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/results" element={<Results />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/participants" element={<Participants />} />
        <Route path="/posters" element={<Posters />} />
      </Routes>
      <BottomNav />
    </BrowserRouter>
  );
}
