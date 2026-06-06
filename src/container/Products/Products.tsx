import { useEffect, useState } from 'react'
import axiosApi from '../../axiosApi.ts'
import ProductCard from '../../components/ProductCard/ProductCard.tsx'
import type { ApiProducts, Product } from '../../types.ts'

const Products = () => {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)

    const fetchProducts = async () => {
        setLoading(true)

        try {
            const response = await axiosApi.get<ApiProducts | null>('/products.json')
            const productsData = response.data

            if (productsData === null) {
                setProducts([])
                return
            }

            const productsList = Object.keys(productsData).map((id) => ({
                id,
                ...productsData[id],
            }))

            setProducts(productsList)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        void fetchProducts()
    }, [])

    return (
        <section className="page">
            <h2>All</h2>

            {loading ? <p>Loading...</p> : null}

            {!loading && products.length === 0 ? (
                <p>Products are empty</p>
            ) : null}

            <div className="products">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}

export default Products