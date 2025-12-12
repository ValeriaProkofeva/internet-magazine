import { useState, useEffect } from "react";
import axios from "axios";
import styles from './CardsPage.module.css'
import CreateProductForm from "./CreateProductForm/CreateProductForm";
import CardProduct from "./CardProduct/CardProduct";
import Header from "../../Header/Header";
import Footer from "../../Footer/Footer";


function CardsPage() {
   
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(
                    "https://torguisam.ru/api/product/oksei-all-products"
                );
                
                setProducts(response.data.slice(0, 30));
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []); 
    const refreshProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://torguisam.ru/api/product/oksei-all-products"
            );
            setProducts(response.data.slice(0, 30));
            setLoading(false);
        } catch (err) {
            console.error("Ошибка при обновлении товаров:", err);
            setError(err.message);
            setLoading(false);
        }
    };
    
    const handleProductCreated = (newProduct) => {
        refreshProducts();
        setShowCreateForm(false);
    };
    if (loading) return <div className="loading">Загрузка товаров...</div>;
    if (error) return <div className="error">Ошибка: {error}</div>;

    return (
<>
       <Header></Header>

        <div className="App">
            <h1 className={styles.CatH1}>Каталог товаров</h1>
            <div className="create-product-section">
                <button
                    className="toggle-form-button"
                    onClick={() => setShowCreateForm(!showCreateForm)}
                >
                    {showCreateForm ? "Скрыть форму" : "Создать новый товар"}
                </button>
            </div>
            {showCreateForm && (
                <CreateProductForm onProductCreated={handleProductCreated} />
            )}
            <div className={styles.CatCont}>
                {products.map((product) => (
                    <CardProduct key={product.id} product={product} />
                ))}
            </div>
        </div>
         <Footer></Footer>
        </>
    );
}

export default CardsPage