import { Link } from "react-router-dom";
import Menu from './Menu';
import Contact from "./Contact";

const Home = () => {

  return (
    <div className="relative pt-25 md:pt-30 mx-auto min-h-dvh min-w-[320px] max-w-[640px]">
      <div className='text-center px-7 mx-auto'>
        <h1 className="text-orange-600 text-4xl pb-2 sm:w-100 mx-auto">Keep yourself healthy eating well</h1>
        <p className="text-2xl">
          With us, you have the confort of getting your desirous food hot and on time. Therefore, make your order and you will not forget!
        </p>
        <button
          className="w-30 bg-orange-600 text-white my-4 pb-1 rounded-xl"
        >
          <Link to="/menu">Order now</Link>
        </button>
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 justify-center items-center gap-10 my-10 rounded-full">
        <img src="./garlic-chicken.jpg" alt="Garlic Chicken" className="bg-white p-10 mx-auto rounded-full shadow-xl" />
        <img src="./snowpeas-basil.jpg" alt="Snowpeas Basil" className="bg-white  p-10 mx-auto rounded-full shadow-xl" />
        <img src="./pizza-carbonara.jpg" alt="Pizza Carbonara" className="bg-white  p-10 mx-auto rounded-full shadow-xl" />
      </div>
      <div className="text-center my-10 px-10">
        <h2 className="text-orange-600 text-2xl font-medium">About Us</h2>
        <div className="text-gray-900 text-xl text-center">
          <p>Provide a quality food ordering services is our value. Satisfy our customers is our mission.</p>
        </div>
      </div>
      <div className="text-center my-10 px-10">
        <h2 className="text-orange-600 text-2xl font-medium">
          Our Services
        </h2>
        <ul className="text-gray-900 text-xl text-center">
          <li>Accept and manage orders onsite and online</li>
          <li>Prepare and deliver on time</li>
          <li>Free of charges</li>
        </ul>
      </div>
      <div className="text-center my-10 px-10 pb-10">
        <h2 className="text-orange-600 text-2xl font-medium">Contact Us</h2>
        <p className="sm:w-[70%] text-xl mx-auto pb-5">
          We would like to hear from you! Feel free to tell us, how we can do better!
        </p>
        <Contact />
      </div>
    </div>
  );
};

export default Home;
