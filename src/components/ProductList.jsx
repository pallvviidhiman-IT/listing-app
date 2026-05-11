import ProductCard from "./ProductCard";

function ProductList({ products }) {
 return (
 <div className="product-list">
 {products.map((item) => (
 <ProductCard
 key={item.id}
 item={item}
 />
 ))}
 </div>
 );
}
export default ProductList;