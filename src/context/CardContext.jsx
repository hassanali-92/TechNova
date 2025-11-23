import { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [ShopOpen, setShopOpen] = useState(false);

  const addToCart = (cartItem, cartQty, CardGifts) => {
    let productIndex = cartItems.findIndex(
      (itm) => itm.id === cartItem.id && itm.CardGifts === CardGifts
    );

    if (productIndex === -1) {
      let product = { ...cartItem, cartQty, CardGifts };

      setCartItems([...cartItems, product]);
    } else {
      const copyCartItems = [...cartItems];
      copyCartItems[productIndex].cartQty += cartQty;
      setCartItems([...copyCartItems]);
    }
  };

  const updateCartQty = (cartItem, deltaQty) => {
    let index = cartItems.findIndex(
      (itm) => itm.id === cartItem.id && itm.CardGifts === cartItem.CardGifts
    );

    if (index !== -1) {
      const copyCartItems = [...cartItems];
      copyCartItems[index].cartQty += deltaQty;

      setCartItems([...copyCartItems]);
    }
  };
  const clearCart = () => {
    setCartItems([]);
  };

  const removeCartItem = (cartItem) => {
    // optimize code
    const filterdCartItems = cartItems.filter((item) =>
      item.id === cartItem.id ? item.CardGifts !== cartItem.CardGifts : true
    );

    // const filterdCartItems = cartItems.filter((item) => {
    //   if (item.id === cartItem.id) {
    //     return item.CardGifts !== cartItem.CardGifts;
    //   } else {
    //     return true;
    //   }
    // });

    setCartItems([...filterdCartItems]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.cartQty, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.cartQty,
      0
    );
  };

  const totalCartItems = getTotalItems();
  const totalCartPrice = getTotalPrice();
const value ={
  
        cartItems,
        totalCartItems,
        totalCartPrice,
        ShopOpen,
    setShopOpen,
        addToCart,
        removeCartItem,
        updateCartQty,
        clearCart
      
}
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}