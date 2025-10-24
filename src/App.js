import logo from './logo.svg';
import './App.css';
import Content from './Components/content';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Start from './Components/Start';
import { Box } from '@mui/material';

function App() {
  return (
    <div className="App">
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'hidden' }}>
      <BrowserRouter>
          <Header />
            <Routes>
              <Route path='/' index element={<Start />} />
              <Route path="/content" element={<Content />} />
            </Routes>
          <Footer />
        </BrowserRouter>
      </Box>
    </div>
  );
}

export default App;
