import type { Product } from '../../types.ts'

interface Props {
    product: Product
}

const ProductCard = ({ product }: Props) => {
    return (
        <div className="product-card">
            <img src={product.picture} alt={product.title} />

            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <strong>{product.price} KGS</strong>
        </div>
    )
}

export default ProductCard