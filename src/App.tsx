import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Jobs from './pages/Jobs';
import Aptitude from './pages/Aptitude';
import DSA from './pages/DSA';
import Technical from './pages/Technical';
import HR from './pages/HR';
import Companies from './pages/Companies';
import MockTest from './pages/MockTest';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/aptitude" element={<Aptitude />} />
            <Route path="/dsa" element={<DSA />} />
            <Route path="/technical" element={<Technical />} />
            <Route path="/hr" element={<HR />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/mock-test" element={<MockTest />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
