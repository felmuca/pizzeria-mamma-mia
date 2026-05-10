const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card pizza-card">
      <img src={img} className="card-img-top pizza-img" alt={`Pizza ${name}`} />

      <div className="card-body">
        <h5 className="card-title">Pizza {name}</h5>
      </div>

      <ul className="list-group list-group-flush text-center">
        <li className="list-group-item">
          <p className="mb-1 text-muted">Ingredientes:</p>
          <small>🍕 {ingredients.join(', ')}</small>
        </li>

        <li className="list-group-item">
          <h5 className="mb-0">Precio: ${price.toLocaleString('es-CL')}</h5>
        </li>
      </ul>

      <div className="card-body d-flex justify-content-around">
        <button className="btn btn-outline-secondary btn-sm">Ver más 👀</button>
        <button className="btn btn-dark btn-sm">Añadir 🛒</button>
      </div>
    </div>
  );
};

export default CardPizza;