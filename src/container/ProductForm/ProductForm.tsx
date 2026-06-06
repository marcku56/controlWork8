import {useCallback, useEffect, useState} from 'react'
import type {SubmitEvent} from "react";
import type { ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router'
import axiosApi from '../../axiosApi.ts'
import { productTypes } from '../../constants.ts'
import type { ProductMutation } from '../../types.ts'

const emptyProduct: ProductMutation = {
    type: '',
    title: '',
    description: '',
    price: '',
    picture: '',
}

const ProductForm = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [product, setProduct] = useState<ProductMutation>(emptyProduct)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    let isEdit = false;

    if (id) {
        isEdit = true;
    }

    const fetchProduct = useCallback(async () => {
        if (!id) {
            return
        }

        setLoading(true)

        try {
            const response = await axiosApi.get<ProductMutation | null>(`/products/${id}.json`)

            if (response.data) {
                setProduct(response.data)
            }
        } finally {
            setLoading(false)
        }
    }, [id])

    const changeProduct = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = event.target

        setProduct((prevState) => ({
            ...prevState,
            [name]: value,
        }))
    }

    const submitForm = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (
            product.type.trim() === '' ||
            product.title.trim() === '' ||
            product.price.trim() === ''
        ) {
            setError('Fill required fields')
            return
        }

        setSaving(true)
        setError('')

        try {
            if (id) {
                await axiosApi.put(`/products/${id}.json`, product)
            } else {
                await axiosApi.post('/products.json', product)
            }

            navigate('/')
        } finally {
            setSaving(false)
        }
    }

    useEffect(() => {
        const loadProduct = async () => {
            await fetchProduct();
        };

        void loadProduct()
    }, [fetchProduct]);

    return (
        <section className="page formPage">
            <h2>{isEdit ? 'Edit product' : 'Add new product'}</h2>

            {loading ? <p>Loading...</p> : null}
            {error ? <p className="error">{error}</p> : null}

            {!loading ? (
                <form onSubmit={submitForm}>
                    <label>
                        Type:
                        <select name="type" value={product.type} onChange={changeProduct}>
                            <option value="">Select type</option>
                            {productTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.title}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Title:
                        <input
                            type="text"
                            name="title"
                            value={product.title}
                            onChange={changeProduct}
                        />
                    </label>

                    <label>
                        Description:
                        <textarea
                            name="description"
                            value={product.description}
                            onChange={changeProduct}
                        />
                    </label>

                    <label>
                        Picture:
                        <input
                            type="text"
                            name="picture"
                            value={product.picture}
                            onChange={changeProduct}
                        />
                    </label>

                    <label>
                        Price:
                        <input
                            type="number"
                            name="price"
                            value={product.price}
                            onChange={changeProduct}
                        />
                    </label>

                    <button type="submit" disabled={saving}>
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                </form>
            ) : null}
        </section>
    )
}

export default ProductForm