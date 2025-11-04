import React from "react";

const Pagination = ({
  handleClick,
  handleNext,
  handlePrev,
  noOfPages,
  currentPage,
}) => {
  return (
    <div
      style={{
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button
        style={{ cursor: "pointer" }}
        onClick={handlePrev}
        disabled={currentPage === 0}
      >
        ⬅️
      </button>
      {[...Array(noOfPages).keys()].map((n) => {
        return (
          <button
            className={currentPage === n ? "active" : ""}
            style={{
              margin: "2px",
              cursor: "pointer",
              width: "50px",
              display: "flex",

              alignItems: "center",
              justifyContent: "center",
            }}
            key={n}
            onClick={() => handleClick(n)}
          >
            {n + 1}
          </button>
        );
      })}
      <button
        style={{ cursor: "pointer" }}
        onClick={handleNext}
        disabled={currentPage === noOfPages - 1}
      >
        ➡️
      </button>
    </div>
  );
};

export default Pagination;
