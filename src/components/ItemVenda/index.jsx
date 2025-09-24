import React from "react";
import "./style.css";

export default function ItemVenda({
  title = "Template Vendas Pro",
  img = "https://via.placeholder.com/600x350.png?text=Template+Padrão",
  desc = "Landing pronta para lançamentos digitais, com seção de prova social e formulário de captura.",
  oldPrice = "R$ 199,90",
  newPrice = "R$ 79,90",
  link = "https://descomplicandosite.com/otavioadv/",
  whatsapp = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Template%20Vendas%20Pro.%20Como%20funciona%3F"
}) {
  return (
    <article className="card">
      <div className="card-body">
        <a href={link} target="_blank" rel="noopener noreferrer">
          <img
            className="card-img"
            src={img}
            alt={title}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/600x350.png?text=Imagem+Indisponível";
            }}
          />
        </a>

        <h2 className="card-title">{title}</h2>

        <p className="card-desc">{desc}</p>

        <div className="price">
          <span className="old">{oldPrice}</span>
          <span className="new">{newPrice}</span>
        </div>

        <a
          className="btn-whatsapp"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Fale conosco
        </a>
      </div>
    </article>
  );
}
