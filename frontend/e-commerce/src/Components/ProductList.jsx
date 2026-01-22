import { useNavigate } from "react-router-dom";

const ProductList = ({ products }) => {

  const navigate = useNavigate();
  
  if (products.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500 text-lg">
        No products found
      </p>
    );
  }

  return (
    <div className="grid grid-cols-5 gap-6 p-6">
      {products.map(product => (
        <div key={product._id} className="border p-4 rounded shadow-lg" onClick={()=> navigate(`/product/${product._id}`)}>
          <img
            src={`http://localhost:5001/${product.image}`}
            className="h-40 w-full object-cover mb-2"
          />
          <h2 className="font-bold">{product.name}</h2>
          <p>₹ {product.price}</p>
          <p className="text-sm text-gray-500">{product.category}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
