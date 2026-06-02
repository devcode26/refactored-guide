import React, { useState } from "react";

function Post(props) {
  const [curtidas, setCurtidas] = useState(0);
  const [compartilhamentos, setCompartilhamentos] = useState(0);
  const [favorito, setFavorito] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "20px" }}>
      <img
        src={props.imagem}
        alt={props.titulo}
        style={{ width: "300px" }}
      />

      <h2>{props.titulo}</h2>
      <p>{props.legenda}</p>

      <p>Curtidas: {curtidas}</p>
      <p>Compartilhamentos: {compartilhamentos}</p>
      <p>
        Favorito: {favorito ? "⭐ Favoritado" : "❌ Não Favoritado"}
      </p>

      <button onClick={() => setCurtidas(curtidas + 1)}>
        Curtir
      </button>

      <button
        onClick={() =>
          setCurtidas(curtidas > 0 ? curtidas - 1 : 0)
        }
      >
        Descurtir
      </button>

      <button
        onClick={() =>
          setCompartilhamentos(compartilhamentos + 1)
        }
      >
        Compartilhar
      </button>

      <button onClick={() => setFavorito(!favorito)}>
        Favoritar
      </button>
    </div>
  );
}

export default Post;