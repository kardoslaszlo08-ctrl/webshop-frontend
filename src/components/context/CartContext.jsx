import React, { useEffect, useState, createContext } from "react";
import { getCart } from "../../utils";

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])

    const refreshCart = () =>
        getCart()
            .then(data => setCartItems(data || []))
            .catch(() => setCartItems([]))

    useEffect(() => {
        refreshCart()
    }, [])

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <CartContext.Provider value={{ cartItems, setCartItems, cartCount, refreshCart }}>
            {children}
        </CartContext.Provider>
    )
}