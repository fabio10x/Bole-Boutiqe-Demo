import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="col-span-full text-center text-stone-400 uppercase tracking-widest pt-12">
        No products found. Switch to Admin Panel to add some.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-16">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
