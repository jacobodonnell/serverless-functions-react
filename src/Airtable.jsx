import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const Airtable = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const { data } = await axios.get("/api/products");
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className="section section-center">
      <div className="title">
        <h2>Airtable</h2>
        <div className="title-underline"></div>
        <div className="products">
          {products.map((product) => {
            const { id, imgUrl, price, name } = product;
            return (
              <Link to={`/product?id=${id}`} key={id}>
                <article className="product">
                  <img src={imgUrl} alt={name} />
                  <div className="info">
                    <h5>{name}</h5>
                    <h5 className="price">${price}</h5>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Airtable;
