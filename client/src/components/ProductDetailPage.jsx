import { useState } from "react";
import { formatPrice, getStockLabel } from "../utils/format";

function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/picture.png";
}

export default function ProductDetailPage({
  product,
  user,
  loading,
  error,
  onBack,
  onCreateOrder,
}) {
  const [quantity, setQuantity] = useState("1");
  const [fieldError, setFieldError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleQuantityChange = (event) => {
    const value = event.target.value;

    if (!/^\d*$/.test(value)) {
      setFieldError("Введите целое число.");
      return;
    }

    if (value === "") {
      setQuantity("");
      setFieldError("Введите количество.");
      return;
    }

    if (Number(value) < 1) {
      setQuantity(value);
      setFieldError("Количество должно быть больше нуля.");
      return;
    }

    if (product && Number(value) > product.stock) {
      setQuantity(value);
      setFieldError("Доступно не более " + product.stock + " шт.");
      return;
    }

    setQuantity(value);
    setFieldError("");
  };

  const handleSubmit = async () => {
    if (!user) {
      setFieldError("Войдите, чтобы оформить заказ.");
      return;
    }

    if (!product) {
      return;
    }

    if (quantity === "") {
      setFieldError("Введите количество.");
      return;
    }

    const count = Number(quantity);

    if (count < 1) {
      setFieldError("Количество должно быть больше нуля.");
      return;
    }

    if (count > product.stock) {
      setFieldError("Доступно не более " + product.stock + " шт.");
      return;
    }

    setSubmitting(true);
    setFieldError("");

    try {
      await onCreateOrder(product.id, count);
      setQuantity("1");
    } catch (requestError) {
      setFieldError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-bar">
        <h1>Карточка товара</h1>
        <button type="button" className="btn" onClick={onBack}>
          ← Назад
        </button>
      </div>

      {loading && <div className="panel loading-text">Загрузка...</div>}

      {error && <div className="panel field-error">{error}</div>}

      {!loading && !error && !product && (
        <div className="panel empty-state">Товар не найден.</div>
      )}

      {!loading && !error && product && (
        <div className="panel">
          <div className="detail-grid">
            <img
              className="detail-image"
              src={product.image ? product.image : "/picture.png"}
              alt={product.name}
              onError={handleImageError}
            />

            <div>
              <h2 className="detail-title">
                {product.manufacturer
                  ? product.manufacturer + " | " + product.name
                  : product.name}
              </h2>

              <div className="detail-fields">
                <p>
                  <strong>Категория:</strong>{" "}
                  {product.category?.name || "Без категории"}
                </p>
                <p>
                  <strong>Производство:</strong>{" "}
                  {product.manufacturer || "Не указано"}
                </p>
                <p>
                  <strong>Состав:</strong>{" "}
                  {product.composition || "Не указан"}
                </p>
                <p>
                  <strong>Описание:</strong>{" "}
                  {product.description || "Не указано"}
                </p>
                <p>
                  <strong>Остаток:</strong> {product.stock} шт. (
                  {getStockLabel(product.stock)})
                </p>
              </div>

              <div className="detail-price">
                {product.discountPercent > 0 ? (
                  <>
                    <span className="price-old">{formatPrice(product.price)}</span>
                    <span className="price-current">
                      {formatPrice(product.finalPrice)}
                    </span>
                    <span className="discount-badge">
                      Скидка -{product.discountPercent}%
                    </span>
                  </>
                ) : (
                  <>
                    <span className="price-current">
                      {formatPrice(product.finalPrice)}
                    </span>
                    <span className="field-hint">Без скидки</span>
                  </>
                )}
              </div>

              <div className="detail-order">
                <label htmlFor="quantity-input">
                  <strong>Количество:</strong>
                </label>
                <div className="qty-row">
                  <input
                    id="quantity-input"
                    className="input qty-input"
                    value={quantity}
                    onChange={handleQuantityChange}
                    placeholder="1"
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSubmit}
                    disabled={!user || submitting || product.stock === 0}
                  >
                    {submitting ? "Оформление..." : "Оформить заказ"}
                  </button>
                </div>

                {fieldError && <div className="field-error">{fieldError}</div>}

                {!user && (
                  <div className="field-hint">
                    Войдите в систему, чтобы оформить заказ.
                  </div>
                )}

                {product.stock === 0 && (
                  <div className="field-hint">Товара нет в наличии.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
