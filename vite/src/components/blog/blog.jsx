import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import img18 from "@/img18.png";
import img19 from "@/img19.png";
import img20 from "@/img20.png";
import img21 from "@/img21.png";
import img22 from "@/img22.png";
import img23 from "@/img23.png";
import img24 from "@/img24.png";

const Blog = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="bg-[#272727] text-white overflow-hidden pt-[20px]">
      <div
        className="bg-[url(@/bg2.png)] flex justify-self-center w-[1420px] h-[100vh] bg-cover"
        data-aos="fade-in"
      >
        <div className="mt-[400px] ml-[200px]" data-aos="fade-right">
          <p>Rent</p>
          <h1 className="font-bold text-[40px] md:text-[60px] md:ml-0 ml-[400px] w-[200px] md:w-[700px]">
            Furnished Apartments for Rent{" "}
            <span className="text-[#FCD54C]">in Dubai</span>
          </h1>
        </div>
      </div>

      <div className="flex gap-[5px] ml-[100px] pt-[30px]" data-aos="fade-up">
        <p>Main &gt;</p>
        <p>Services &gt;</p>
        <p>Rent &gt;</p>
        <p className="text-[#929292]">Furnished Apartments in Dubai</p>
      </div>

      <div className="flex justify-self-center">
        <div data-aos="fade-up">
          <p className="text-[#929292] w-[500px] pt-[100px]">
            This response is important for our ability to learn from mistakes...
          </p>
          <p className="text-[#929292] w-[500px] pt-[30px]">
            One touch of a red-hot stove...
          </p>
          <p className="text-[#929292] w-[500px] pt-[30px]">
            This response is important for our ability to learn from mistakes...
          </p>
          <p className="text-[#929292] w-[500px] pt-[30px]">
            One touch of a red-hot stove...
          </p>
        </div>
      </div>

      <img
        src={img18}
        alt=""
        className="flex justify-self-center mt-[50px]"
        data-aos="zoom-in"
      />

      <div className="flex justify-self-center" data-aos="fade-up">
        <h2 className="text-[30px] font-bold mr-[180px] mt-[60px]">
          Methods for Everyone
        </h2>
      </div>

      <div className="flex justify-self-center">
        <div data-aos="fade-left">
          <p className="text-[#929292] w-[500px] pt-[10px]">
            This response is important...
          </p>
          <p className="text-[#929292] w-[500px] pt-[30px]">
            One touch of a red-hot stove...
          </p>
          <p className="text-[#929292] w-[500px] pt-[30px]">
            This response is important...
          </p>
        </div>
      </div>

      <img
        src={img19}
        alt=""
        className="w-[500px] flex justify-self-center mt-[50px]"
        data-aos="zoom-in"
      />

      <div
        className="flex justify-center gap-[20px] mt-[200px]"
        data-aos="fade-up"
      >
        <div>
          <img src={img20} alt="" data-aos="fade-right" />
          <img src={img21} alt="" className="mt-[30px]" data-aos="fade-right" />
        </div>
        <div>
          <img src={img22} alt="" data-aos="fade-left" />
        </div>
      </div>

      <div
        className="md:flex-row flex-col md:ml-0 ml-[100px] flex justify-center gap-[200px] mt-[100px]"
        data-aos="zoom-in-up"
      >
        <div className="flex gap-[20px] items-center">
          <h2 className="text-[#FCD54C] text-[60px] font-bold">20</h2>
          <p className="font-bold">
            YEARS <br /> WORKING
          </p>
        </div>
        <div className="flex gap-[20px] items-center">
          <h2 className="text-[#FCD54C] text-[60px] font-bold">7</h2>
          <p className="font-bold">
            TALANTED <br /> MANAGERS
          </p>
        </div>
        <div className="flex gap-[20px] items-center">
          <div className="flex">
            <h2 className="text-[#FCD54C] text-[60px] font-bold">100</h2>
            <p className="text-[#FCD54C] text-2xl font-bold">+</p>
          </div>
          <p className="font-bold">
            COMPLITLY <br /> PROJECTS
          </p>
        </div>
      </div>

      <div
        className=" text-white p-8 max-w-5xl mx-auto mt-[50px]"
        data-aos="fade-up"
      >
        <h2 className="text-xl font-semibold mb-4">Challenge</h2>
        <p className="mb-4 text-gray-300">
          To and from, fascinated her: every pebble...
        </p>

        <h3 className="font-semibold mb-2">Everything along the way</h3>
        <p className="mb-4 text-gray-300">One touch of a red-hot stove...</p>

        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Everything along the way, to and from...</li>
          <li>Everything was interesting to her...</li>
          <li>One touch of a red-hot stove...</li>
          <li>We quickly learn to fear...</li>
        </ul>
      </div>

      <div
        data-aos="zoom-in"
        className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black py-16 text-center relative"
      >
        <div className="px-6 md:px-20 lg:px-40">
          <p className="text-sm mb-2">Do you have any questions?</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact us</h2>

          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your mail"
              className="p-3 rounded-l-lg w-64 md:w-80 outline-none bg-white"
              data-aos="fade-right"
            />
            <button
              className="bg-black text-white px-6 rounded-r-lg"
              data-aos="fade-left"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto px-6 md:px-20 py-10" data-aos="fade-up">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#FCD54C] text-black text-left">
              <th className="p-3">Included in the package</th>
              <th className="p-3 text-center">Complete management</th>
              <th className="p-3 text-center">Partial control</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>

      <div className="bg-[#272727] px-6 md:px-20 py-12 text-white">
        <div
          className="flex justify-between items-center mb-8"
          data-aos="fade-down"
        >
          <h2 className="text-2xl font-semibold">We will also propose</h2>
          <a
            href="#"
            className="text-gray-300 hover:text-[#FCD54C] flex items-center gap-2 text-sm"
          >
            View all services →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative" data-aos="fade-right">
            <img
              src={img23}
              alt="service1"
              className="w-full h-[300px] object-cover"
            />
            <div className="absolute bottom-4 left-4">
              <h3 className="text-lg font-semibold">Mortgage Registration</h3>
            </div>
          </div>

          <div
            className="bg-[#FCD54C] text-black flex flex-col justify-between p-6"
            data-aos="zoom-in"
          >
            <div>
              <h3 className="text-lg font-bold mb-4">Mortgage Registration</h3>
              <p className="text-sm">
                A person applying for a mortgage in the United Arab Emirates...
              </p>
            </div>
            <a
              href="#"
              className="text-sm font-semibold flex items-center gap-2 mt-6"
            >
              Learn more →
            </a>
          </div>

          <div className="relative" data-aos="fade-left">
            <img
              src={img24}
              alt="service2"
              className="w-full h-[300px] object-cover"
            />
            <div className="absolute bottom-4 left-4">
              <h3 className="text-lg font-semibold">Mortgage Registration</h3>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-t border-gray-700" />
    </div>
  );
};

export default Blog;
