import { Link } from "react-router-dom";
import { BiShow } from "react-icons/bi";
import { BiIdCard } from "react-icons/bi";
import { MdOutlineAddBox,} from "react-icons/md";


const Sidebar = () => {
  return (
    <>
    <div className="w-64 min-h-screen bg-emerald-600 text-white p-5">
      <h2 className="text-2xl font-semibold mb-5">Admin Panel</h2>
      <nav>
        <ul className="space-y-4">
          <li>
            <Link
              to="/add-product"
              className="flex items-center p-2 bg-gray-700 rounded"
            >
              <MdOutlineAddBox className="text-sky-800 text-4xl mr-2 " />
              Add Product
            </Link>
          </li>
          <li>
            <Link
              to="/read-products"
              className="flex items-center p-2 bg-gray-700 rounded"
            >
              <BiShow className="text-sky-800 text-4xl mr-2" /> View Products
            </Link>
          </li>
          <li>
            <Link
              to="/product-cards"
              className="flex items-center p-2 bg-gray-700 rounded"
            >
              <BiIdCard className="text-sky-800 text-4xl mr-2" /> Product Cards
            </Link>
          </li>

          <li>
            <Link
              to="/showaddtocart"
              className="flex items-center p-2 bg-gray-700 rounded"
            >
              <BiIdCard className="text-sky-800 text-4xl mr-2" /> ShowAddToCart
            </Link>
          </li>
        </ul>
      </nav>
    </div>
    </>
  );
};

export default Sidebar;
