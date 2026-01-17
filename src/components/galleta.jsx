import { useEffect, useState } from 'react';

import axios from 'axios';
import './galleta.css';

export default function Galleta() {
  const [galletas, setGalletas] = useState(0);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const response = await axios.get('http://localhost:3000/galletas');

    const data = response.data;

    const galletas = data.galletas + 1;

    setGalletas(galletas);
  };

  const galletaClick = () => {
    setGalletas((prev) => {
      postGalleta();

      return prev + 1;
    });
  };

  const postGalleta = async () => {
    await axios.post('http://localhost:3000/galletas', {
      count: galletas
    });
  };

  return (
    <>
      <button className='contador-galletas' onClick={galletaClick}>
        <span>{galletas}</span>

        <Chispa top={5} left={5} size={12} />
        <Chispa top={40} left={8} />
        <Chispa top={5} left={40} size={15} />
        <Chispa top={40} left={40} size={8} />
      </button>
    </>
  );
}

function Chispa(prop) {
  return (
    <div
      className='chispa'
      style={{
        top: prop.top,
        left: prop.left,
        width: prop.size,
        height: prop.size
      }}
    />
  );
}
