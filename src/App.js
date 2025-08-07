import Header from './components/Header';
import Hero from './Hero';
import Partners from './Partners';
import HowWeWork from './HowWeWork';
import Charity from './Charity';
import Footer from './components/Footer';
import './App.css';
import Reviews from './Reviews';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Partners />
      <HowWeWork />
      <Reviews />
      <Charity />
      <Footer />
    </div>
  );
}

export default App;
