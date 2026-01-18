import './App.css';
import './fn.js';
import Galleta from './components/galleta.jsx';
import Anime from './components/anime.jsx'

function App() {
  return (
    <>
      <div className='container'>
        <Anime />
        <Galleta />
      </div>
    </>
  );
}
export default App;
