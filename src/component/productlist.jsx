import Shop from "./Shop";

const ProductList = ({ products }) => {
  return (
    <div className="grid grid-cols-4 gap-4 p-5">
      {products.map((product) => (
        <Shop
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
          category={product.category}
          rating={product.rating}
        />
      ))}
    </div>
  );
};

export default ProductList;
