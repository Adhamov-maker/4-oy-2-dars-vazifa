import ProductCard from "./components/ProductCard"
import products from "./data/products"
import "./App.css"

function App() {
    return (
        <main className="products">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    name={product.name}
                    image={product.image}
                    rating={product.rating}
                    reviews={product.reviews}
                    description={product.description}
                    tags={product.tags}
                    servingSize={product.servingSize}
                    totalServings={product.totalServings}
                    affordability={product.affordability}
                    price={product.price}
                />
            ))}
        </main>
    )
}

export default App