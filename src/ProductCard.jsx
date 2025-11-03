import styles from "./ProductCard.module.css";
const ProductCard = ({ title, imgUrl, key }) => {
  return (
    <>
      <div className={styles.cardContainer} key={key}>
        <img src={imgUrl} alt={title} />
        <div>
          <span>{title}</span>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
