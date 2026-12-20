import { useState, useEffect } from 'react'

interface Post {
  titulo: string;
  subtitulo: string;
  capa: string;
}

export default function App() {
  const [nutri, setNutri] = useState([] as Post[]);

  useEffect(() => {
    function loadApi() {
      let url = "https://sujeitoprogramador.com/rn-api/?api=posts";

      fetch(url)
        .then((result) => result.json())
        .then((data) => {
          // console.log(data);
          setNutri(data);
        })
        .catch((error) => console.log(error)); // Para mostrar erro caso exista!
    }

    loadApi();
  }, []);

  return (
    <div className="container">
      <header>
        <strong>React Nutrição</strong>
      </header>

      {nutri.map((item, index) => (
        <article key={index} className="post">
          <strong>{item.titulo}</strong>
          
          <img
            src={item.capa}
            alt={item.titulo}
            className="capa"
          />
          
          <p
            className="subtitulo">{item.subtitulo}
          </p>

          <a className='botao'>Acessar</a>


        </article>
      ))}
    </div>
  )
}

