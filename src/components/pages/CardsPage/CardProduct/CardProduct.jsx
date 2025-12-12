import styles from './CardProduct.module.css'

function CardProduct({ product }) {

  return (
    <div className={styles.Card}>
      <div className="product-image">
        <img className={styles.CardImg} src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <span className={styles.CardH}>ID: {product.id}</span>
        <h3 className={styles.CardH2}>{product.name}</h3>
        <p className={styles.CardH3}>
          {product.description && product.description.length > 50
            ? product.description.substring(0, 50) + "..."
            : product.description || "Описание отсутствует"}
        </p>
      </div>
    </div>
  );
}

export default CardProduct