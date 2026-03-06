import React, { useEffect } from 'react'
import Navbar from './Navbar'
// import axios from 'axios';
// import { apiData } from '../utils/apiData';
import Spinner from './Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/ShopCart/productSlice';
import { addToCart } from '../features/ShopCart/cartSlice';

const ProductList = () => {
    // const [products, setProducts] = useState([]);
    // const [loading, setLoading] = useState(false);
    // useSelector --------
    const { items: products, status } = useSelector(state => (state.products));
    useSelector(state => state.cart);
    const dispatch = useDispatch()

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts())
        }
    }, [status]);

    if (status === 'loading') return <Spinner />;
    if (status === 'failed') return <p>Failed to load Products, please try again...</p>


    // const fetchProduct = async () => {
    //     setLoading(true)
    //     try {
    //         const response = await axios.get(`${apiData}`);
    //         console.log(response.data);
    //         setProducts(response.data)
    //     } catch (error) {
    //         console.log(error);
    //     } finally {
    //         setLoading(false)
    //     }
    // }


    // useEffect(() => {
    //     fetchProduct()
    // }, [])

    // if (loading) return <Spinner />;
    return (
        <>
            <Navbar />
            <div className="product-list">
                {
                    products.map((product, index) => {
                        return (
                            <div className="product-card" key={index}>
                                <img src={product.image} alt="image title" />
                                <h2>{product.title.length > 20 ? `${product.title.slice(0, 20)}...` : product.title}</h2>
                                <p>Price : ${product.price}</p>
                                <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
                            </div>

                        )
                    })
                }
            </div>
        </>
    )
}

export default ProductList