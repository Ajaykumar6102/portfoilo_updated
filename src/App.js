import './App.css';
import Navbar from './components/Navbar';
import { Routes , Route } from 'react-router-dom';
import About from './components/pages/About';
import Service from './components/pages/Service';
import Contact from './components/pages/Contact';
import Home from './components/pages/Home';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* <Route path='/' element={<Home/>}/> */}
        <Route path='/#about' element= {<About/>}/>
        <Route path='/service' element= {<Service/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
    </div>
  );
}

export default App;
