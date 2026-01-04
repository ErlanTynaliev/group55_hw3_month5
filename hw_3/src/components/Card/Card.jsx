function Card({ id, name, image }) {
  const handleClick = () => {
    console.log(id, name);
  };

  return (
    <div className="card">
      {image && <img src={image} alt={name} className="card-image" />}
      <p className="card-title">{name}</p>
      <button className="card-button" onClick={handleClick}>
        Добавить в корзину
      </button>
    </div>
  );
}

export default Card;
