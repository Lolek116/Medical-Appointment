import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Appointments from './pages/Appointments';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Appointments />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
