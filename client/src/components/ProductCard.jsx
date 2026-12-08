import { formatPrice, getStockLabel } from "../utils/format";

function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/picture.png";
}

export default function ProductCard({ product, onSelect }) {
  const imageSrc = product.image ? product.image : "/picture.png";
  const cardClass = product.stock <= 3 ? "product-card low-stock" : "product-card";
  const title = product.manufacturer
    ? product.manufacturer + " | " + product.name
    : product.name;
  const categoryName = product.category?.name || "Без категории";
  const composition = product.composition || product.description || "";

  return (
    <article className={cardClass} onClick={() => onSelect(product.id)}>
      <img
        className="product-thumb"
        src={imageSrc}
        alt={product.name}
        onError={handleImageError}
      />

      <div>
        <h3 className="product-title">{title}</h3>
        <div className="product-meta">
          <span>Категория: {categoryName}</span>
          <span>Количество: {getStockLabel(product.stock)}</span>
          <span>Состав: {composition}</span>
        </div>
      </div>

      <div className="product-price-col">
        {product.discountPercent > 0 ? (
          <>
            <span className="price-old">{formatPrice(product.price)}</span>
            <span className="price-current">{formatPrice(product.finalPrice)}</span>
            <span className="discount-badge">
              Скидка -{product.discountPercent}%
            </span>
          </>
        ) : (
          <>
            <span className="price-current">{formatPrice(product.finalPrice)}</span>
            <span className="field-hint">Без скидки</span>
          </>
        )}
      </div>
    </article>
  );
}
