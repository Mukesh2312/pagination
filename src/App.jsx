import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import ProductCard from "./ProductCard";

const PAGE_SIZE = 10;
function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await axios("https://dummyjson.com/products?limit=10");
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

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {data
          ? data.map((item) => {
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
    </>
  );
}

export default App;
