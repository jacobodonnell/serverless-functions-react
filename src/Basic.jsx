import { useEffect, useState } from "react";
import axios from "axios";

const url =
  "https://serverless-functions-course-od.netlify.app/api/2-basic-api";

const Basic = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const { data } = await axios.get(url);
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
        <h2>basic setup</h2>
        <div className="title-underline"></div>
        <div className="products">
          {products.map((product) => {
            const {
              id,
              image: { url: imageUrl },
              price,
              name,
            } = product;
            return (
              <article className="product" key={id}>
                <img src={imageUrl} alt={name} />
                <div className="info">
                  <h5>{name}</h5>
                  <h5 className="price">${price}</h5>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Basic;
