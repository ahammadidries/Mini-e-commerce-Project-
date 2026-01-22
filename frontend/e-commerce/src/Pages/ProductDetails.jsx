import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`http://localhost:5001/api/products/${id}`);
      const data = await res.json();
      setProduct(data.data);
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="w-100 mx-auto mt-10">
      <img
        src={`http://localhost:5001/${product.image}`}
        alt={product.name}
        className="w-full h-96 object-fill rounded"
      />

      <h1 className="text-3xl text-center font-bold mt-6">{product.name}</h1>
      <p className="text-xl text-center mt-2">₹ {product.price}</p>
      <p className="text-gray-500 text-center mt-2">{product.category}</p>
    </div>
  );
};

export default ProductDetails;
