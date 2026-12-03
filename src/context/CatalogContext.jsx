import { createContext } from 'react'

export const CatalogContext = createContext()
export const CatalogProvider = ({ children }) => {
    const items = [
        {
            id: 1,
            name: "Margarita",
            description: "Tomato sauce, mozzarella, basil",
            price: 2500
        },
        {
            id: 2,
            name: "Pepperoni",
            description: "Tomato sauce, mozzarella, pepperoni",
            price: 3000
        },
        {
            id: 3,
            name: "Hawaiian",
            description: "Chicken, pineapple, mozzarella",
            price: 2800
        },
    ]
    return (
        <CatalogContext.Provider value={{ items }}>
            {children}
        </CatalogContext.Provider>
    )
}