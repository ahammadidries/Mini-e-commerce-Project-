import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import CategoryDrop from "./CategoryDrop";
import ProductList from "./ProductList";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceOrder, setPriceOrder] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
  const fetchProducts = async () => {
    const params = new URLSearchParams({
      page,
      limit: 10,
      search,
      category,
      priceOrder
    });

    const res = await fetch(
      `http://localhost:5001/api/products?${params.toString()}`
    );

    const data = await res.json();

    setProducts(data.data);
    setTotalPages(data.pagination.totalPages);
  };

  fetchProducts();
}, [page, search, category, priceOrder]);


  return (
    <>
      <Navbar />

      <CategoryDrop
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        priceOrder={priceOrder}
        setPriceOrder={setPriceOrder}
      />

      <div className="mx-10 mt-5">
        <ProductList products={products} />
      </div>


  <div className="flex justify-center gap-4 mt-6 mb-6">
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className="px-4 py-2 border bg-indigo-700 text-white font-semibold rounded disabled:opacity-50"
  >
    Prev
  </button>

  <span className="px-4 py-2">
    Page {page} of {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() => setPage(page + 1)}
    className="px-4 py-2 border bg-indigo-700 text-white font-semibold rounded disabled:opacity-50"
  >
    Next
  </button>
</div>

    </>
  );
};

export default Products;
