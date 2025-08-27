import React from "react";
import { useParams } from "react-router-dom";
import img4 from "@/img4.png";
import img6 from "@/img6.png";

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
];

const Product = () => {
  let { id } = useParams();
  let product = cards.find((el) => el.id === id);

  if (!product) return <h1>Not found</h1>;

  return (
    <div className="p-10 text-white">
      <img src={product.img} alt={product.title} />
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p>{product.desc}</p>
    </div>
  );
};


export default Product;
