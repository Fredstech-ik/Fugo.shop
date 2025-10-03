import { products } from "../data/products";
import type { Product } from "../type/Product";

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="relative isolate p-8 bg-white rounded-lg shadow-md transition before:absolute before:top-0 before:left-0 before:w-full before:h-[65%] before:bg-gray-100 before:-z-10 hover:before:h-full before:transition-all">
      <h4 className="text-xl font-medium text-text-dark">{product.name}</h4>
      <p className="mb-6 text-lg text-text-light">
        ${product.price.toFixed(2)}
      </p>
      <img
        src={product.image}
        alt={product.name}
        className="mx-auto max-w-[275px]"
      />
    </div>
  );
}

export default function Products() {
  return (
    <section id="product" className="py-16 container-custom">
      <h2 className="font-bold text-3xl mb-12">Products</h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
