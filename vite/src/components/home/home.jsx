import React from "react";
import { Link } from "react-router-dom";
import img4 from "@/img4.png";
import img6 from "@/img6.png";
import { useEffect } from "react";
// import logo from "@/logo.png";
// import img1 from "@/img1.png";
import img2 from "@/img2.png";
import img3 from "@/img3.png";
// import img4 from "@/img4.png";
// import img6 from "@/img6.png";
import img13 from "@/img13.png";
import img14 from "@/img14.png";
import img15 from "@/img15.png";
// import img16 from "@/img16.png";
import "animate.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "/src/App.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLine,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);
  let cards = [
    {
      id: "1",
      img: img4,
      title: "Discover Architecture",
      date: "July 03, 2022",
      desc: "Full description for architecture project...",
    },
    {
      id: "2",
      img: img6,
      title: "Modern Design",
      date: "August 15, 2023",
      desc: "Full description for modern design project...",
    },
    {
      id: "3",
      img: img15,
      title: "Dubai",
      date: "March 12, 2024",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: "4",
      img: img15,
      title: "Dubai",
      date: "April 20, 2024",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ];

  return (
    <div className="bg-[#272727] text-white overflow-hidden pt-[20px]">
      <div className="bg-[url('@/bg.png')] w-[1420px] h-[100vh] bg-cover mt-[20px] flex justify-self-center">
        <div className="scale-up-center md:mt-[200px] md:ml-[200px] ml-[530px] mt-[200px]">
          <h2>LOREM IPSUM</h2>
          <h1 className="text-[50px] md:text-[76px] font-bold">
            Welcome Home <br />{" "}
            <span className="bg-[#FCD54C] text-transparent bg-clip-text">
              To
            </span>{" "}
            Luxury
          </h1>
          <h2 className="font-bold">Book a consultation &gt;</h2>
        </div>
        <div className="md:flex md:flex-col gap-4.5 text-[20px] ml-[620px] mt-[20px] hidden">
          <FaFacebookF />
          <FaTwitter />
          <FaYoutube />
          <FaInstagram />
          <FaLinkedin />
        </div>
        <div className="hidden animate__animated animate__bounceInDown w-[1000px] h-[150px] bg-[#272727] md:flex justify-between absolute top-[705px] left-[470px]">
          <div className="flex gap-[30px] items-center mr-[50px] ml-[50px]">
            <h2 className="text-[60px] font-bold text-[#FCD54C]">01</h2>
            <p>
              Lorem Ipsum <br /> Dolorem apset
            </p>
          </div>
          <div className="flex gap-[30px] items-center mr-[50px] ml-[50px]">
            <h2 className="text-[60px] font-bold">02</h2>
            <p>
              Lorem Ipsum <br /> Dolorem apset
            </p>
          </div>
          <div className="flex gap-[30px] items-center mr-[50px] ml-[50px]">
            <h2 className="text-[60px] font-bold">03</h2>
            <p>
              Lorem Ipsum <br /> Dolorem apset
            </p>
          </div>
        </div>
      </div>
      <div className="text-center md:text-start md:ml-0 ml-[40px] md:flex md:flex-row flex-col justify-center gap-[400px] mt-[120px]">
        <h2 className="text-[30px] font-bold">Latest projects</h2>
        <div className="flex gap-[30px] items-center">
          <a className="text-[#FCD54C]" href="#">
            All
          </a>
          <a className="text-white" href="#">
            Building
          </a>
          <a className="text-white" href="#">
            Interior
          </a>
          <a className="text-[#929292]" href="#">
            View all projects
          </a>
        </div>
      </div>
      <div className="block md:hidden">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="mySwiper"
        >
          {cards.map((el) => (
            <SwiperSlide key={el.id}>
              <div className="relative w-[300px] h-[400px] overflow-hidden group">
                <img
                  className="w-full h-full object-cover"
                  src={el.img}
                  alt={el.title}
                />
                <div className="absolute inset-0 bg-[#FCD54C] bg-opacity-90 flex flex-col justify-center items-start p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h2 className="text-2xl font-bold mb-3">{el.title}</h2>
                  <p className="text-sm text-black mb-6">{el.desc}</p>
                  <Link
                    to={`/home/${el.id}`}
                    className="font-bold flex items-center gap-2 hover:text-gray-800"
                  >
                    See project →
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="hidden md:block">
        <Swiper
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="mySwiper"
        >
          {cards.map((el) => (
            <SwiperSlide key={el.id}>
              <div className="relative w-[300px] h-[400px] overflow-hidden group">
                <img
                  className="w-full h-full object-cover"
                  src={el.img}
                  alt={el.title}
                />
                <div className="absolute inset-0 bg-[#FCD54C] bg-opacity-90 flex flex-col justify-center items-start p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h2 className="text-2xl font-bold mb-3">{el.title}</h2>
                  <p className="text-sm text-black mb-6">{el.desc}</p>
                  <Link
                    to={`/home/${el.id}`}
                    className="font-bold flex items-center gap-2 hover:text-gray-800"
                  >
                    See project →
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}

          <SwiperSlide>
            <div className="relative w-[300px] h-[400px] overflow-hidden group">
              <img
                className="w-full h-full object-cover"
                src={img15}
                alt="Dubai"
              />
              <div className="absolute inset-0 bg-[#FCD54C] bg-opacity-90 flex flex-col justify-center items-start p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-2xl font-bold mb-3">Dubai</h2>
                <p className="text-sm text-black mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <a
                  href="#"
                  className="font-bold flex items-center gap-2 hover:text-gray-800"
                >
                  See project →
                </a>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative w-[300px] h-[400px] overflow-hidden group">
              <img
                className="w-full h-full object-cover"
                src={img15}
                alt="Dubai"
              />
              <div className="absolute inset-0 bg-[#FCD54C] bg-opacity-90 flex flex-col justify-center items-start p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-2xl font-bold mb-3">Dubai</h2>
                <p className="text-sm text-black mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <a
                  href="#"
                  className="font-bold flex items-center gap-2 hover:text-gray-800"
                >
                  See project →
                </a>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div
        data-aos="fade-up"
        className="text-white px-6 py-16 md:px-20 lg:px-40 flex justify-center"
      >
        <div className="">
          <p className="md:text-sm text-2xl font-semibold text-yellow-400 mb-4 md:ml-0 ml-[100px]">
            Our expertise
          </p>
          <h1 className="text-2xl md:text-5xl font-bold leading-tight mb-6 md:text-start text-center md:ml-0 ml-[20px] md:w-[500px] w-[300px]">
            "The best apartment in Dubai" we will find your dream
          </h1>
          <p className="text-gray-300 leading-relaxed md:text-start text-center md:ml-0 ml-[30px] text-sm md:text-base w-[300px] md:w-[570px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            nibh massa, euismod ut libero id, blandit posuere augue. Morbi porta
            volutpat diam egestas ultrices. Phasellus tempus fringilla neque,
            nec viverra orci tristique vel. In efficitur vehicula magna, varius
            pellentesque nisl vehicula vel. Aenean vel sem ac elit commodo
            finibus in nec massa. Nulla facilisi. Nulla vestibulum venenatis
            sollicitudin. Etiam auctor mollis justo eu tincidunt. Aliquam varius
            varius tortor. Cras id venenatis sem. Quisque ut risus ex. Sed et
            tempor massa. Praesent ac eros hendrerit, congue justo ac, molestie
            urna. Fusce nec neque vitae dolor dapibus elementum. Maecenas nec
            orci quis sem condimentum dapibus varius a lorem. Lorem ipsum dolor
            sit amet, consectetur adipiscing elit.
          </p>
        </div>
      </div>
      <div className="bg-[url(@/enhanced_img5.png)] w-[1420px] h-[100vh] bg-cover mt-[20px] flex justify-self-center"></div>
      <div className=" text-white">
        <div
          data-aos="fade-down"
          className="px-6 md:px-20 lg:px-40 py-16 text-center"
        >
          <p className="text-xl md:text-2xl">
            “Don’t limit yourself. Many people limit themselves to what they
            think they can do. You can go as far as your mind lets you. What you
            believe, remember, you can achieve.”{" "}
            <span className="text-yellow-400">– Mary Kay Ash</span>
          </p>
        </div>

        <div className="px-6 md:px-20 lg:px-40 py-10 grid md:grid-cols-2 gap-10">
          <div data-aos="fade-right">
            <img src={img2} alt="img2" className="rounded-lg mb-6" />
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis.
              Pellentesque augue elit, rutrum sit amet commodo vel, porta purus.
              Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet
              purus, sit amet pellentesque neque est id tortor. In egestas, erat
              a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus
              nec tellus. Aenean a scelerisque nisi. Nullam pretium fermentum
              nunc, feugiat placerat urna rutrum eget. Nullam mattis justo
              consequat risus. Donec imperdiet enim id efficitur pharetra. Nam
              sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt
              auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices
              est vitae suscipit. Pellentesque elementum purus non nisl pharetra
              consequat. Nunc in venenatis orci.
            </p>
          </div>

          <div data-aos="fade-left">
            <img src={img3} alt="img3" className="rounded-lg mb-6" />
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut
              ullamcorper dapibus ante, eu tincidunt orci feugiat vel. Curabitur
              eget lectus lectus. Pellentesque malesuada, felis at accumsan
              interdum, nisi mi fermentum est, eu suscipit dui lorem a dui.
              Aliquam rhoncus lectus in leo vestibulum efficitur. Suspendisse
              tortor quam, faucibus a lacinia a, bibendum vitae quam.
              Suspendisse disce et metus et orci rutrum dictum eu eu nibh.
              Suspendisse blandit id diam in rhoncus. Nam volutpat hendrerit
              enim, sed aliquet quam gravida at. Nullam dictum sagittis nisi, eu
              porta sem mollis eu. Nulla faucibus sed ipsum sed sodales.
              Curabitur varius iaculis felis, in aliquet sem suscipit quis. Ut
              vulputate, magna ac bibendum elementum, nulla magna tincidunt
              urna, a venenatis dolor arcu sed leo.
            </p>
          </div>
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
              />
              <button className="bg-black text-white px-6 rounded-r-lg">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between mr-[20px] ml-[100px] mt-[100px] items-center">
        <h2 data-aos="fade-left" className="text-[35px] font-bold">
          Useful articles
        </h2>
        <p data-aos="fade-right" className="text-[#929292]">
          View all articles &gt;
        </p>
      </div>
      <div
        data-aos="fade-up"
        className="mt-[50px] flex flex-col md:flex-row justify-between md:mx-[100px] mx-[20px] mb-[20px] gap-[20px] items-center md:items-start"
      >
        <img
          src={img4}
          alt=""
          className="w-full md:w-[300px] h-auto object-cover"
        />

        <div className="flex justify-center w-full md:w-[360px] border border-[#FCD54C] p-5">
          <div className="text-center md:text-left">
            <p className="mt-[20px] md:mt-[50px]">July 03, 2022</p>
            <h2 className="font-bold text-xl md:text-2xl pt-[20px] md:pt-[50px]">
              Discover Architecture
            </h2>
            <p className="text-[#929292] mt-[15px] md:mt-[20px] md:w-[300px] w-full">
              Projects for many large domestic and foreign corporations,
              enterprises in many fields such
            </p>
            <button className="text-[#FCD54C] mt-[20px] md:mt-[30px]">
              Learn more &gt;
            </button>
          </div>
        </div>

        <img
          src={img6}
          alt=""
          className="w-full md:w-[300px] h-auto object-cover"
        />
      </div>
      <div
        data-aos="fade-up"
        className="flex gap-[50px] justify-center md:flex-row flex-col"
      >
        <img src={img13} alt="" />
        <img src={img14} alt="" />
      </div>
      <div
        data-aos="fade-down"
        className=" text-white min-h-screen py-12 px-6 md:px-[200px] mt-[100px]"
      >
        <h1 className="text-4xl font-bold mb-4">FAQ</h1>
        <hr className="border-gray-700 mb-4" />

        <p className="text-gray-300 text-sm mb-6">
          The largest and oldest Quotations Page on the Web with about 30
          categories
        </p>

        <div className=" text-gray-300 text-sm p-4 rounded mb-8 leading-relaxed">
          Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis.
          Pellentesque augue elit, rutrum sit amet commodo vel, porta quis
          purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet
          purus, sit amet pellentesque neque est id tortor. In egestas, erat a
          dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec
          tellus. Aenean a scelerisque nisi...
        </div>

        <hr className="border-gray-700 mb-4" />

        <div
          data-aos="fade-up"
          className="flex justify-between items-center py-4 border-b border-gray-700 text-gray-200 hover:text-white cursor-pointer"
        >
          <span>
            A huge collection of inspirational quotes, thoughts of greatest
            minds in history
          </span>
          <span className="text-gray-400 text-lg">➔</span>
        </div>

        <div
          data-aos="fade-up"
          className="flex justify-between items-center py-4 border-b border-gray-700 text-gray-200 hover:text-white cursor-pointer"
        >
          <span>Quotations from the great works of literature</span>
          <span className="text-gray-400 text-lg">➔</span>
        </div>

        <div
          data-aos="fade-up"
          className="flex justify-between items-center py-4 border-b border-gray-700 text-gray-200 hover:text-white cursor-pointer"
        >
          <span>Read quotes and sayings from famous people in history</span>
          <span className="text-gray-400 text-lg">➔</span>
        </div>

        <div
          data-aos="fade-up"
          className="flex justify-between items-center py-4 border-b border-gray-700 text-gray-200 hover:text-white cursor-pointer"
        >
          <span>Collected quotes from Albert Einstein</span>
          <span className="text-gray-400 text-lg">➔</span>
        </div>
      </div>
      <hr className="border-gray-700 my-8" />
      
    </div>
  );
};

export default Home;
