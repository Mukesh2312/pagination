import styles from "./ProductCard.module.css";
const ProductCard = ({ title, imgUrl }) => {
  return (
    <>
      <div className={styles.cardContainer}>
        <img src={imgUrl} alt={title} />
        <div>
          <span>{title}</span>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
