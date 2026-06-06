import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header/Header.tsx'
import Products from './container/Products/Products.tsx'
import ProductForm from './container/ProductForm/ProductForm.tsx'

const App = () => {
    return (
        <div className="app">
            <Header />

            <main className="container">
                <Routes>
                    <Route path="/" element={<Products />} />
                    <Route path="/:typeId" element={<Products />} />
                    <Route path="/products/add" element={<ProductForm />} />
                    <Route path="/products/:id/edit" element={<ProductForm />} />
                </Routes>
            </main>
        </div>
    )
}

export default App