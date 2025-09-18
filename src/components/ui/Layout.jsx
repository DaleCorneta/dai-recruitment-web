import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col w-full">
          <Header />
          <main>
              <Outlet />
          </main>
          <Footer />
    </div>
  );
};

export default Layout;
