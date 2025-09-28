export type Guitar = {         // ? Estructura type Nombre = {} | Estructura interface Nombre {}
    id: number
    name: string
    image: string
    description: string
    price: number
}

// ? Estructura de Heredar con Interface
/* export interface CartItem extends Guitar{
    quantity:number
} */
// ? Estructura de Heredar con Interface
export type CartItem = Guitar & {
    quantity:number
}

//?  export type GuitarID = Pick<Guitar,'id'>  --- 1> Forma se podria usar /
//?  export type GuitarID = Guitar['id']  --- 2> Forma se podria usar , pero solo se usara Guitar['id'] para tipar directamente en id /


// ? Utility Types

//! Pick
//* Pick selecciona solo algunos atributos que deseas obtener en tu type CartItem y en este caso si se pasa el mouse por encima de CartItem podras ver solo los atributos que seleccionaste 

/* export type CartItem = Pick<Guitar,'id'| 'name'> */

//* Tambien puedes agregar nuevos atributos

/* export type CartItem = Pick<Guitar,'id'| 'name'> & {
    quantity: number;
} */

//! Omit
//* Te permite quitar algunos atributos que no desees usar. 

/* export type CartItem = Omit<Guitar,'image' | 'description'| 'price' > & {
    quantity: number;
} */