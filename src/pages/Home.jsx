import miniLogo from "../assets/mini-logo.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-[url('./assets/bg.svg')] bg-no-repeat bg-cover min-h-screen flex items-start justify-center">
      <div className="container mx-auto">
        <div className="flex items-center justify-center">
          <section className="p-6">
            <div className="container grid gap-6 mx-auto text-center lg:grid-cols-2 xl:grid-cols-4">
              <div className="w-full px-6 py-16 rounded-md sm:px-12 md:px-16 xl:col-span-2 dark:bg-gray-50">
                <h1 className="block text-primary text-md md:text-2xl font-semibold font-poppins">
                  Online Recruitment System
                </h1>
                <hr className="my-4" />
                <p className="mb-6 text-primary text-xl md:text-3xl font-poppins text-start">
                  Select Category
                </p>
                <Link to="/position/Plantilla">
                  <button className="w-full py-2 px-2 font-semibold rounded bg-primary text-white hover:bg-primary/90 font-poppins mb-4">
                    View Plantilla Positions
                  </button>
                </Link>
                <Link to="/position/Non-plantilla">
                  <button
                    type="button"
                    className="w-full py-2 px-2 font-semibold rounded bg-primary text-white hover:bg-primary/90 font-poppins mb-6"
                  >
                    View Non-Plantilla Positions
                  </button>
                </Link>
                <hr className="my-4" />
                <p className="mb-6 text-primary text-xl md:text-3xl  font-poppins text-start">
                  Search
                </p>
                <form
                  noValidate=""
                  action=""
                  className="self-stretch space-y-3"
                >
                  <div className="text-start">
                    <label
                      htmlFor="lastname"
                      className="text-md text-start font-poppins text-primary font-semibold"
                    >
                      <i>Applicant Tracking Number (ATN)</i>
                    </label>
                    <input
                      id="lastname"
                      type="text"
                      placeholder="Enter your ATN"
                      className="w-full rounded-md focus:ring-0 px-2 py-2 border-2 border-gray-300 focus:border-primary focus:outline-none text-gray-800 font-poppins"
                    />
                  </div>
                  <Link to="/applied-position">
                    <button
                      type="button"
                      className="w-full py-2 px-2 font-semibold rounded bg-primary text-white hover:bg-primary/90 font-poppins"
                    >
                      Search
                    </button>
                  </Link>
                </form>
              </div>
              <div className="relative w-full rounded-md xl:col-span-2 h-[585px] overflow-hidden hidden md:block">
                <div className="absolute inset-0 bg-cover bg-center blur-xs bg-[url('./assets/dswd.jpg')]"></div>
                <div className="relative z-10 flex items-center justify-center h-full px-16 py-16 flex-col">
                  <img
                    src={miniLogo}
                    alt="Logo"
                    width={120}
                    height={120}
                    className="mb-8"
                  />
                  <h1 className="text-white text-6xl font-bold font-poppins text-balance text-shadow-md">
                    Department of Social Welfare and Development <br />
                    <br />
                    Career Portal
                  </h1>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Home;
