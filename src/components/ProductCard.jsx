function ProductCard({ item }) {
 return (
 <div className="card">
 <h2>{item.name}</h2>
 <p>₹{item.price}</p>
 </div>
 );
}
export default ProductCard;