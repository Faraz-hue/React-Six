
import { useEffect, useState } from "react"


export default function LoadMoreData() {

    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([])
    const [count, setCount] = useState(0)
    const [disablebtn, setDisableBtn] = useState(false)
    async function fetchProducts() {
        try {
            setLoading(true)
            const response = await fetch(`https://dummyjson.com/products?limit=20&skip=${count === 0 ? 0 : count * 20}`)
            const result = await response.json()

            if (result && result.products
                && result.products.length) {
                setProducts((prevData) =>
                    [...prevData, ...result.products])
                setLoading(false)
            }
            console.log(result)

        }
        catch (e) {
            console.log(e)
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [count])

    useEffect(() => {
        if (products && products.length === 100) setDisableBtn(true)
    }, [products])

    if (loading) {
        return <div>Loading Data Please wait</div>
    }

    return <div className="container-load">
        <div className="product-container">
            {
                products && products.length ?
                    products.map(item =>
                        <div
                            className="product"
                            key={item.id}>
                            <img src={item.thumbnail}
                                alt={item.title} />
                            <p>{item.title}</p>
                        </div>) : null
            }
        </div>
        <div className="button--container">
            <button
                disabled={disablebtn}
                onClick={() => setCount(count + 1)}
            >Load More Products</button>
            {
                disablebtn ? <p style={{ color: "white", marginLeft: "15px", display: "flex" }}>You have reached total products</p> : null
            }
        </div>
    </div>
}