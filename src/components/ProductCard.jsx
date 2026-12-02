import React, { useContext, useState } from "react";
import { CartContext } from "./context/CartContext";
import { addToCart } from "../utils";
import { MyMessage } from "./MyMessage";

export const ProductCard = ({ id, brand, title, price, rating, thumbnail, description, categ_name, filtered }) => {
  const { refreshCart } = useContext(CartContext)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  const handleError = (e) => e.target.src = "/noImage.jpg"

  const handleAddToCart = async () => {
    try {
      const data = await addToCart(id, 1)
      setMessage(data?.msg || 'Sikeres hozzáadás!')
      setError(false)
      // frissítjük a contextben tárolt kosarat
      refreshCart()
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Hiba történt a hozzáadáskor!')
      setError(true)
    }
  }

  return (
    <div className="card bg-base-100 w-62 h-100 shadow-sm">
      <figure>
        <img className="w-full h-full object-contain" src={thumbnail} alt={title} onError={handleError} />
      </figure>
      <div className="card-body">
        <h2 className="card-title flex justify-between"><span>{title}</span> <span className="text-[12px] text-purple-800">{brand}</span></h2>
        {!filtered && <p className="text-secondary text-[10px]">{categ_name}</p>}
        <p className="text-[12px]">{description}</p>
        <div className="flex justify-between">
          <p>Price:<b> {price}$</b></p>
          <p className="w-fit text-end text-[12px] text-purple-800">Rating: <b> {rating}</b></p>
        </div>

        <div className="card-actions justify-end">
          <button onClick={handleAddToCart} className="btn btn-primary">Kosárba</button>
        </div>
        <MyMessage {...{ message, error, setMessage }} />
      </div>
    </div>
  );
};