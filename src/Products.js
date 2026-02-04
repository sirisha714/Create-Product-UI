import { useEffect, useState } from "react";
import { getProducts, createProduct } from "./api";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setProducts(await getProducts());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct(name);
    setName("");
    loadProducts();
  };

  return (
    <div style={{ padding: "20px" }} >
      <h2>Products</h2>

      <form onSubmit={handleSubmit}>
        &nbsp;<input value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Product name"
          required />
          &nbsp;&nbsp;
        <button>Add</button>
      </form>

      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Products;