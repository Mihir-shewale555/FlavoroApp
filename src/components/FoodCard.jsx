import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/CartSlice";

const FoodCard = ({ item, handleToast }) => {
  const { id, name, price, desc, img, category, rating } = item;

  const dispatch = useDispatch();
  return (
    <div className="mb-5">
      <div className="font-bold w-[300px] bg-white p-5 flex flex-col rounded-lg shadow-lg">
        <img
          src={img}
          alt=""
          className="w-auto h-[170px] hover:scale-110 cursor-grab transition-all duration-500"
        />
        <div className="flex justify-between my-3">
          <h2>{name}</h2>
          <span className="text-green-500">₹{price}</span>
        </div>
        <p className=" my-3 text-sm font-normal">{desc.slice(0, 56)}.....</p>
        <div className="flex justify-between p-2">
          <span className="flex items-center gap-2">
            <FaStar color="" className="text-yellow-400" /> {rating}
          </span>
          <button
            onClick={() =>
              dispatch(
                addToCart({ id, name, price, rating, price, qty: 1, img }),
                handleToast(name),
              )
            }
            className="border px-2 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
