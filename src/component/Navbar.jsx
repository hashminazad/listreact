function Navbar() {
  return (
    <div className="flex justify-around bg-blue-200 p-5">
      <div>
        <img src="/src/assets/flipkart.svg" alt="logo" className="w-40" />
      </div>
      <div className="border-2 border-solid flex rounded-xl">
        <input type="text" placeholder="Search here" className="p-2" />
        <span className="p-2">🔍</span>
      </div>
    </div>
  );
}

export default Navbar;
