import star from "../assets/imgs/star.png"

function ProductCard({
    name,
    image,
    rating,
    reviews,
    description,
    tags,
    servingSize,
    totalServings,
    affordability,
    price
}) {
    return (
        <article className="product-card">
            <img className="product-image" src={image} alt={name} />
            <h2>{name}</h2>

            <div
                className="product-rating"
                aria-label={`${rating} out of 5 stars, ${reviews} reviews`}
            >
                {Array.from({ length: rating }, (_, index) => (
                    <img key={index} src={star} alt="" />
                ))}
                <span>({reviews})</span>
            </div>

            <p>{description}</p>

            <ul className="product-tags">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>

            <dl className="product-details">
                <div>
                    <dt>Serving Size</dt>
                    <dd>{servingSize}</dd>
                </div>
                <div>
                    <dt>Total Servings</dt>
                    <dd>{totalServings} servings</dd>
                </div>
                <div>
                    <dt>Affordability</dt>
                    <dd>
                        {"$".repeat(affordability)}
                        <span>{"$".repeat(3 - affordability)}</span>
                    </dd>
                </div>
            </dl>

            <button className="buy-button" type="button">
                Buy now - ${price}
            </button>
        </article>
    )
}

export default ProductCard