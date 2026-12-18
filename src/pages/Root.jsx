import { Outlet, useNavigation } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const Root = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="bg-white text-gray-700">
      {/* Show loader when navigating */}
      {isLoading && <Loader />}

      <a
        href="#main"
        className="absolute left-4 -top-20 z-[100] bg-yellow-400 text-blue-900 px-5 py-3 rounded-lg font-bold focus:top-2"
      >
        Skip to content
      </a>

      {/* The bar stays at the top; the nav inside it scrolls away with the page. */}
      <header className="sticky top-0 z-50">
        <Navbar />
      </header>

      <main id="main" tabIndex={-1} className="outline-0">
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Root;
