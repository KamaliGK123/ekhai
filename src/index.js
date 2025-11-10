import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import AOS from 'aos';
import './index.css';
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

function Main() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return <App />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Main />);
