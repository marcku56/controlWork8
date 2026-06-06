export interface Product {
    id: string
    type: string
    title: string
    description: string
    price: string
    picture: string
}

export interface ProductMutation {
    type: string
    title: string
    description: string
    price: string
    picture: string
}

export interface ApiProducts {
    [id: string]: ProductMutation
}

export interface ProductType {
    id: string
    title: string
}