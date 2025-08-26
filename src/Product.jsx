import { useSearchParams, Link } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";

const Product = () => {
  const [searchParams] = useSearchParams();
  const queryId = searchParams.get("id");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    if (!queryId) {
      setError("Product ID is required");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.get(`/api/products?id=${queryId}`);
      setProduct(data);
      setError(null);
    } catch (error) {
      if (error.response?.status === 404) {
        setError("Product not found");
      } else {
        setError("Failed to load product");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [queryId]);

  if (loading)
    return (
      <section className="section section-center">
        <h2>Loading...</h2>
      </section>
    );
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <section className="section section-center">
      <Link to="/" className="Link">
        Back to Home
      </Link>
      <h1 className="title">{product.name}</h1>
      <div className="title-underline"></div>
      <article className="single-product">
        <img
          alt={product.name}
          className="single-product-img"
          src={product.imgURL}
        />
        <div className="product-info">
          <h5 className="single-product-price">${product.price}</h5>
          <p className="desc">{product.desc}</p>
        </div>
      </article>
    </section>
  );
};

export default Product;
