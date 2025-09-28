import { db } from "../data/db";
import { CartItem, Guitar } from "../types";

export type CartAction =
    { type: 'add-to-cart', payload: { item: Guitar } } |
    { type: 'remove-from-cart', payload: { id: Guitar['id'] } } |
    { type: 'decrease-quantity', payload: { id: Guitar['id'] } } |
    { type: 'increase-quantity', payload: { id: Guitar['id'] } } |
    { type: 'clear-cart' }


export type CartState = {
    data: Guitar[],
    cart: CartItem[]
}

const valorInicialCarrito = (): CartItem[] => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
}

export const initialCart: CartState = {
    data: db,
    cart: valorInicialCarrito()
}

const MIN_ITEMS = 1
const MAX_ITEMS = 5

export const CartReducer = (state: CartState = initialCart, action: CartAction) => {
    if (action.type === 'add-to-cart') {

        const itemExists = state.cart.find(guitar => guitar.id === action.payload.item.id)

        let updatedCart: CartItem[] = []

        if (itemExists) { // existe en el carrito
            updatedCart = state.cart.map(item => {
                if (item.id === action.payload.item.id) {
                    if (item.quantity < MAX_ITEMS) {
                        return { ...item, quantity: item.quantity + 1 }
                    } else {
                        return item
                    }
                } else {
                    return item
                }
            }
            )
        } else {
            const newItem: CartItem = { ...action.payload.item, quantity: 1 }
            updatedCart = [...state.cart, newItem]
        }

        return {
            ...state,
            cart: updatedCart
        }
    }
    if (action.type === 'remove-from-cart') {

        const cart = state.cart.filter(item => item.id !== action.payload.id)
        //? aqui podemos dejar asi cart:updatedCart o cambiar el nombre a updatedCart por cart, en este caso es lo que se esta haciendo en el ejercicio, y como la variable y la llave se llaman igual se evita colocar cart:cart y solo se coloca cart.
        return {
            ...state,
            cart
        }
    }
    if (action.type === 'decrease-quantity') {

        const cart = state.cart.map(item => {
            if (item.id === action.payload.id && item.quantity > MIN_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity - 1
                }
            }
            return item
        })
        return {
            ...state,
            cart
        }
    }
    if (action.type === 'increase-quantity') {

        const cart = state.cart.map(item => {
            if (item.id === action.payload.id && item.quantity < MAX_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity + 1
                }
            }
            return item
        })
        return {
            ...state,
            cart
        }
    }
    if (action.type === 'clear-cart') {
        return {
            ...state,
            cart: []
        }
    }
    return state
}