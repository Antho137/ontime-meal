import { Link } from "react-router-dom";

const UserCart = ({ cart, deleteFromCart, totalCost, setCart, deleteCart }) => {
  return (
    <div
      className={`fixed left-0 top-0 right-0 z-20 bg-slate-400 px-4 pt-1 pb-2 mx-auto text-center rounded-xl ${
        cart.length > 0 ? "block max-w-[340px] text-sm" : "hidden"
      }`}
    >
      <div className="flex justify-between items-center pb-1">
        <h3 className="text-2xl text-white">The cart</h3>
        <button
          className="text-white text-3xl cursor-pointer"
          onClick={() => deleteCart()}
        >
          &times;
        </button>
      </div>
      {cart.length === 0 ? (
        <p className="empty-cart">The cart is empty!</p>
      ) : (
        <div>
          <ul>
            {cart.map((item) => (
              <li key={item.product.id} className="my-1 py-1 bg-white rounded">
                <div className="flex justify-between items-center my-0 mx-2">
                  <div className="max-w-[60px] h-auto float-left">
                    <img src={item.product.image} alt="" />
                  </div>
                  <div className="font-bold">
                    <p className="text-orange-600">{item.product.name}</p>
                    <div className="flex justify-between items-center my-2 mx-3">
                      <button
                        className="text-lg bg-gray-300 px-2 pb-1 rounded-lg cursor-pointer"
                        onClick={() => {
                          setCart((prevCart) => {
                            const updatedCart = prevCart.map((prevItem) =>
                              prevItem.product.id === item.product.id
                                ? { ...prevItem, quantity: item.quantity + 1 }
                                : prevItem
                            );

                            return updatedCart;
                          });
                        }}
                      >
                        +
                      </button>
                      <p className="px-2">{item.quantity}</p>
                      <button
                        className="text-lg bg-gray-300 px-2 pb-1 rounded- cursor-pointer"
                        onClick={() => {
                          setCart((prevCart) => {
                            const updatedCart = prevCart.map((prevItem) =>
                              prevItem.product.id === item.product.id
                                ? {
                                    ...prevItem,
                                    quantity: Math.max(item.quantity - 1, 0),
                                  }
                                : prevItem
                            );

                            return updatedCart;
                          });
                        }}
                      >
                        -
                      </button>
                    </div>
                  </div>
                  <div className="text-xl mt-1">
                    <p>${item.product.price}</p>
                  </div>
                  <div className="mt-1">
                    <button
                      className="bg-orange-600 text-white px-2 pt-0.5 pb-1 rounded-md cursor-pointer"
                      onClick={() => deleteFromCart(item.product)}
                    >
                      X
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="">
            <p className="text-xl text-white">Total: ${totalCost()}</p>
            <button className="w-34 bg-orange-600 text-white text-[12px] text-center pb-1 pt-0.5 px-2 my-2 rounded-md">
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCart;
