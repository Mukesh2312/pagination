import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

const PAGE_SIZE = 10;
function App() {
  const [data, setData] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await axios("https://dummyjson.com/products?limit=400 ");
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
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const handleClick = (n) => {
    setCurrentPage(n);
  };

  const handleNext = () => {
    setCurrentPage((next) => next + 1);
  };
  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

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
          ? data.slice(start, end).map((item) => {
              return (
                <ProductCard
                  key={item.id}
                  imgUrl={item.thumbnail}
                  title={item.title}
                />
              );
            })
          : "loading...⬇️"}
      </div>

      <Pagination
        handleClick={handleClick}
        handleNext={handleNext}
        handlePrev={handlePrev}
        noOfPages={noOfPages}
        currentPage={currentPage}
      />
    </>
  );
}

export default App;
