import { useRef } from "react";
import Card from "./components/card";



function App() {
  const sliderRef = useRef(null);

  const ListaAnime = [
    { tittle: "Fullmetal Alchemist", Sinopsis: "Dos hermanos alquimistas buscan recuperar sus cuerpos tras un experimento prohibido., ", img: "https://m.media-amazon.com/images/I/91fhhUusE1L._AC_UF1000,1000_QL80_.jpg" },
    { tittle: "Trigun", Sinopsis: "Un pistolero legendario pacifista es perseguido por su enorme recompensa.", img: "https://m.media-amazon.com/images/I/71tPvSFAW5L._AC_UF894,1000_QL80_.jpg" },
    { tittle: "Neon Genesis Evangelion", Sinopsis: "Jóvenes pilotos combaten criaturas misteriosas mientras enfrentan traumas emocionales profundos.", img: "https://m.media-amazon.com/images/M/MV5BZjZjZGI3ZDQtODNmZC00NjE0LTlmYTUtOTljMWI2YjNmMTQ0XkEyXkFqcGc@._V1_.jpg" },
    { tittle: "Ranma ½", Sinopsis: "Comedia romántica sobre un chico que se transforma en chica con agua fría.", img: "https://i.pinimg.com/236x/35/f3/79/35f379786868d50726fd4ecfb1e03f45.jpg" },
    { tittle: "Mushoku Tensei: Jobless Reincarnation", Sinopsis: "Un hombre renace en un mundo mágico decidido a vivir sin arrepentimientos.", img: "https://m.media-amazon.com/images/M/MV5BYWQwNjk3MDItNDAxMS00YTQ2LWEyNDctMGYyZTE5OGQxNGQ1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { tittle: "Sentenced to Be a Hero", Sinopsis: "Un criminal es condenado a luchar eternamente como héroe en misiones imposibles.", img: "https://static.wikia.nocookie.net/dengeki/images/f/f4/Yuusha-kei_1.jpg" },
    { tittle: "Classroom of the Elite", Sinopsis: "Estudiantes compiten en una escuela donde la inteligencia y la manipulación lo son todo.", img: "https://upload.wikimedia.org/wikipedia/en/5/52/Y%C5%8Dkoso_Jitsuryoku_Shij%C5%8D_Shugi_no_Ky%C5%8Dshitsu_e%2C_Volume_1.jpg" },
    { tittle: "Frieren: Beyond Journeys End", Sinopsis: "Una elfa reflexiona sobre la vida tras perder a sus compañeros héroes.", img: "https://m.media-amazon.com/images/M/MV5BZTI4ZGMxN2UtODlkYS00MTBjLWE1YzctYzc3NDViMGI0ZmJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { tittle: "Takopi", Sinopsis: "Un alienígena intenta ayudar a una niña humana, provocando consecuencias muy oscuras.", img: "https://ogre.natalie.mu/media/news/comic/2024/1209/takopi_tv_web_fix_150ppi.jpg" },

  ];

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 350;
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 350;
  };

  return (
    <div style={{ position: "relative" }}>

      <button onClick={scrollLeft} className="btn-left">{'<'}</button>
      <button onClick={scrollRight} className="btn-right">{'>'}</button>

      <div className="card-container" ref={sliderRef}>
        {ListaAnime.map((card, i) => (
          <Card
            key={i}
            tittle={card.tittle}
            Sinopsis={card.Sinopsis}
            img={card.img}
          />
        ))}
      </div>

    </div>
  );
}

export default App;
