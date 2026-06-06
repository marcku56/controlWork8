import { Link } from 'react-router'
import type { Product } from '../../types.ts'
import FoodIcon from '../../assets/foodIcon.jpg';

interface Props {
    product: Product
    onDelete: (id: string) => void
}

const ProductCard = ({ product, onDelete }: Props) => {
    return (
        <div className="productCard">
            <div className="productActions">
                <Link to={`/products/${product.id}/edit`}>Edit</Link>
                <button type="button" onClick={() => onDelete(product.id)}>
                    Delete
                </button>
            </div>

            <img src={FoodIcon} alt={product.title} />

            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <strong>{product.price} KGS</strong>
        </div>
    )
}

export default ProductCard