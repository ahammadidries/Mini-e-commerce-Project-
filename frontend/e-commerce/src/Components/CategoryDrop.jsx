const CategoryDrop = ({
  search,
  setSearch,
  category,
  setCategory,
  priceOrder,
  setPriceOrder
}) => {
  return (
    <form className="flex justify-center gap-6">
      <div>
        <label className="font-semibold">Category:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 border-2 p-2 rounded"
        >
          <option value="">All</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="sports">Sports</option>
          <option value="toys">Toys</option>
        </select>
      </div>

      <div>
        <label className="font-semibold">Price:</label>
        <select
          value={priceOrder}
          onChange={(e) => setPriceOrder(e.target.value)}
          className="h-10 border-2 p-2 rounded"
        >
          <option value="">Default</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </div>

      <div>
        <label className="font-semibold">Search:</label>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 border-2 p-2 rounded"
          placeholder="Search"
        />
      </div>
    </form>
  );
};

export default CategoryDrop;
