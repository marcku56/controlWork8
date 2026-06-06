import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axiosApi from '../../axiosApi.ts'
import ProductCard from '../../components/ProductCard/ProductCard.tsx'
import TypesMenu from '../../components/TypesMenu/TypesMenu.tsx'
import type { ApiProducts, Product } from '../../types.ts'
import {useCallback} from "react";
import {productTypes} from "../../constants.ts";

const Products = () => {
    const { typeId } = useParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const title = productTypes.find((type) => type.id === typeId)?.title || 'All'

    const fetchProducts = useCallback(async () => {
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

            const productsList: Product[] = []

            for (const id in productsData) {
                productsList.push({
                    id,
                    ...productsData[id],
                })
            }

            setProducts(productsList)
        } finally {
            setLoading(false)
        }
    }, [typeId])

    const deleteProduct = async (id: string) => {
        await axiosApi.delete(`/products/${id}.json`)
        await fetchProducts()
    }

    useEffect(() => {
        const load = async () => {
            await fetchProducts();
        };

        void load();
    }, [fetchProducts]);

    return (
        <div className="productsPage">
            <TypesMenu />

            <section className="page productsContent">
                <h2>{title}</h2>

                {loading ? <p>Loading...</p> : null}

                {!loading && products.length === 0 ? (
                    <p>Products are empty</p>
                ) : null}

                <div className="products">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onDelete={deleteProduct}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default Products