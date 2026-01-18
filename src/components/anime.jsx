import axios from 'axios';
import { useEffect, useState } from 'react';

function Anime() {
  const [animes, setAnimes] = useState([]);

  // start
  useEffect(() => {
    fetchAnimes();
  }, []);

  const fetchAnimes = async () => {
    const response = await axios.get('http://localhost:3000/animes');

    const data = response.data;

    console.log(data);

    setAnimes(data);
  };

  return (
    <>
      <div className=''>
        <ul>
          {animes.map((anime, index) => {
            return <li>{anime.title}</li>;
          })}
        </ul>
      </div>
    </>
  );
}
export default Anime;
