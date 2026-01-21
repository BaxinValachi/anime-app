import "./card.css";

const Card = ({ tittle, Sinopsis, img }) => {

    return (
        <div className="card">
            <img src={img} alt="" className="card__img" />
            <div className="card__content">
                <p className="card__title">{tittle}</p>

                <p className="card__description">{Sinopsis}</p>

            </div>
        </div>
    );
}



export default Card;