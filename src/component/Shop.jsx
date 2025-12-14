const Shop = ({ image, name, price, category, rating }) => {
  return (
    <div className="border-2 border-gray-300 rounded-xl shadow-md p-4 w-64">
      <img className="w-full h-48 object-cover mb-2" src={image} alt={name} />
      <h3 className="font-semibold">{name}</h3>
      <p>₹{price}</p>
      <p>{category}</p>
      <p>⭐ {rating}</p>
      <button className="bg-blue-600 w-50 rounded-xl ">add to cart</button>
    </div>
  );
};

export default Shop;
