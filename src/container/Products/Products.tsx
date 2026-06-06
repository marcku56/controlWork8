import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axiosApi from '../../axiosApi.ts'
import ProductCard from '../../components/ProductCard/ProductCard.tsx'
import TypesMenu from '../../components/TypesMenu/TypesMenu.tsx'
import { productTypes } from '../../constants.ts'
import type { ApiProducts, Product } from '../../types.ts'

const Products = () => {
    const { typeId } = useParams()
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)

    const activeType = productTypes.find((type) => type.id === typeId)
    const title = activeType ? activeType.title : 'All'

    const fetchProducts = async () => {
        setLoading(true)

        try {
            const url = typeId
                ? `/products.json?orderBy="type"&equalTo="${typeId}"`
                : '/products.json'

            const response = await axiosApi.get<ApiProducts | null>(url)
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
    }, [typeId])

    return (
        <div className="products-page">
            <TypesMenu />

            <section className="page products-content">
                <h2>{title}</h2>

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
        </div>
    )
}

export default Products