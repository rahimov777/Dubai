import React from "react";
import { Link, Outlet, NavLink } from "react-router-dom";
import logo from "@/logo.png";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const Layout = () => {
  return (
    <div>
      <header className="bg-[#272727] text-white overflow-hidden pt-[20px]">
        <div className="flex flex-col md:flex-row gap-[30px] animate__animated animate__bounceInLeft md:justify-between ml-[50px] mr-[50px] items-center text-center md:items-center md:text-left">
          <div>
            <img src={logo} alt="" />
          </div>
          <div className="flex gap-[30px] items-center text-white">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-[#FCD54C]" : "text-white"
              }
            >
              HOME
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? "text-[#FCD54C]" : "text-white"
              }
            >
              BLOG
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-[#FCD54C]" : "text-white"
              }
            >
              ABOUT
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-[#FCD54C]" : "text-white"
              }
            >
              CONTACT
            </NavLink>
          </div>
          <div className="flex items-center">
            <button className="animate__animated animate__bounceInRight w-[200px] h-[35px] bg-[#FCD54C] text-black">
              Book a consultation
            </button>
          </div>
          <div className="animate__animated animate__bounceInRight flex gap-[20px] items-center">
            <h2 className="text-[#FCD54C]">EN</h2>
            <h2 className="text-[#929292]">RU</h2>
          </div>
          <div className="flex items-center animate__animated animate__bounceInRight">
            <p>+7 (212) 674-25-10</p>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer
        data-aos="fade-down"
        className=" text-gray-300 px-6 md:px-20 py-10 bg-[#272727] overflow-hidden pt-[20px]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-8">
          <div>
            <h4 className="text-white font-semibold mb-4">Buy</h4>
            <ul className="space-y-2 text-sm">
              <li>Apartment in Dubai</li>
              <li>House in Dubai</li>
              <li>Apartments in Dubai</li>
              <li>Loft in Dubai</li>
              <li>Penthouse in Dubai</li>
              <li>Villa in Dubai</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Property management in Dubai, UAE</li>
              <li>Sell property in Dubai, UAE</li>
              <li>Rent property in Dubai, UAE</li>
              <li>Investments in Dubai, UAE</li>
              <li>Real estate for cryptocurrency in Dubai</li>
              <li>Moving to Dubai, UAE</li>
            </ul>
          </div>

          <img src={logo} alt="" />

          <div>
            <h4 className="text-white font-semibold mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>Video</li>
              <li>Podcasts</li>
              <li>Laws</li>
              <li>Questions and answers</li>
              <li>Books</li>
              <li>Articles</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">About company</h4>
            <ul className="space-y-2 text-sm">
              <li>Jobs</li>
              <li>Story</li>
              <li>Licenses</li>
              <li>Why are we</li>
              <li>Real estate agency</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>964 Worthington Drive</li>
              <li>Dubai, UAE</li>
              <li>dubairealty@mail.com</li>
            </ul>
            <button className="mt-4 bg-[#FBBF24] text-black font-semibold text-sm py-2 px-4  hover:bg-yellow-300 transition">
              Book a consultation
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>Copyright © 2022 Dubai Realty</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaInstagram />
            <FaLinkedin />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
