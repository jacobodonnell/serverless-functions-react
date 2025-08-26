import axios from "axios";
import { configDotenv } from "dotenv";
configDotenv();

export default async (event, context) => {
  try {
    const queryId = context.url.searchParams.get("id");

    if (queryId) {
      return await getSingleProduct(queryId);
    } else {
      return await getAllProducts();
    }
  } catch (error) {
    if (error.response) {
      // Server responded with error status
      return new Response(JSON.stringify(error.response.data), {
        status: error.response.status,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }
    // Network or other error
    console.log(error);
    return new Response("Server error", { status: 500 });
  }
};

const getAllProducts = async () => {
  const { data } = await axios({
    method: "GET",
    url: "https://api.baserow.io/api/database/rows/table/650958/?user_field_names=true",
    headers: {
      // eslint-disable-next-line no-undef
      Authorization: `Token ${process.env.BASEROW_API_KEY}`,
    },
  });

  const products = data.results.map((product) => {
    const { id, name, desc, price } = product;
    const imgUrl = product.image[0].url;
    return {
      id,
      name,
      desc,
      price,
      imgUrl,
    };
  });

  return new Response(JSON.stringify(products), {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
};

const getSingleProduct = async (queryId) => {
  const { data } = await axios({
    method: "GET",
    url: `https://api.baserow.io/api/database/rows/table/650958/${queryId}/?user_field_names=true`,
    headers: {
      // eslint-disable-next-line no-undef
      Authorization: `Token ${process.env.BASEROW_API_KEY}`,
    },
  });

  const { id, name, desc, price } = data;
  const imgURL = data.image[0].url;
  const product = { id, name, desc, price, imgURL };

  return new Response(JSON.stringify(product), {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
};
