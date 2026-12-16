import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import About from './components/About.jsx';
import ContactForm from './components/ContactForm.jsx';

export default function App() {
  const [message, setMessage] = useState('');

  function enquire(product) {
    setMessage(`I would like to know more about ${product}.`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products onEnquire={enquire} />
        <About />
        <ContactForm message={message} setMessage={setMessage} />
      </main>
      <footer>
        <a href="#home" className="logo"><span className="logo-mark" aria-hidden="true">T</span>Tinkro Labs</a>
        <span>© {new Date().getFullYear()} Tinkro Labs. Learning by making.</span>
      </footer>
    </>
  );
} 



 
