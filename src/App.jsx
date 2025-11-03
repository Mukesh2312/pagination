import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import ProductCard from "./ProductCard";

const PAGE_SIZE = 10;
function App() {
  const [data, setData] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await axios("https://dummyjson.com/products?limit=300");
      const data = await res.data.products;
      // console.log(data);
      setData(data);
    } catch (error) {
      console.error(error);
    }
  };

  // console.log(data);
  const totalProducts = data.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);

  return (
    <>
      <center>
        <h3>Pagination</h3>
      </center>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "1rem",
        }}
      >
        {data
          ? data.slice(0, 10).map((item) => {
              return (
                <ProductCard
                  key={item._id}
                  imgUrl={item.thumbnail}
                  title={item.title}
                />
              );
            })
          : "loading...⬇️"}
      </div>
      <div style={{ textAlign: "center" }}>
        {[...Array(noOfPages).keys()].map((n) => {
          return (
            <span
              style={{
                border: "1px solid",
                padding: "2px 6px",
                margin: "2px",
                cursor: "pointer",
              }}
              key={n}
            >
              {n}
            </span>
          );
        })}
      </div>
    </>
  );
}

export default App;
