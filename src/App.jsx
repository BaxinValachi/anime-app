import './App.css';
import './fn.js';
import Card from './components/card.jsx';




function App() {
  const ListaAnime = [
    { tittle: 'Anime1', Sinopsis: 'descripcion del anime' },
    { tittle: 'Anime2', Sinopsis: 'descripcion del anime' },
    { tittle: 'Anime3', Sinopsis: 'descripcion del anime' },
  ]
  return (
    <>
      {ListaAnime.map((card) => (
        <Card
          tittle={card.tittle}
          Sinopsis={card.Sinopsis}
        />
      ))}
    </>
  );
}

export default App;
