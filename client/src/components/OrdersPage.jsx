import {
  formatDate,
  formatPrice,
  getStatusName,
} from "../utils/format";

export default function OrdersPage({
  orders,
  user,
  loading,
  error,
  onBack,
  onCancelOrder,
  onCompleteOrder,
  onDeleteOrder,
}) {
  const isAdmin = user.role === "admin";
  const isManagerOrAdmin = user.role === "manager" || user.role === "admin";

  const handleDelete = (orderId) => {
    const result = window.confirm("Удалить заказ №" + orderId + "?");
    if (result) {
      onDeleteOrder(orderId);
    }
  };

  return (
    <div>
      <div className="page-bar">
        <h1>Управление заказами</h1>
        <button type="button" className="btn" onClick={onBack}>
          ← Назад
        </button>
      </div>

      {loading && <div className="panel loading-text">Загрузка...</div>}

      {error && <div className="panel field-error">{error}</div>}

      {!loading && !error && orders.length === 0 && (
        <div className="panel empty-state">Заказов пока нет.</div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="panel order-composition">
          <table className="table orders-table">
            <thead>
              <tr>
                <th>Дата</th>
                <th>Клиент</th>
                <th>Товар</th>
                <th>Кол-во</th>
                <th>Сумма</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{order.user?.fullName || "-"}</td>
                  <td>{order.product?.name || "-"}</td>
                  <td>{order.quantity}</td>
                  <td>{formatPrice(order.totalPrice)}</td>
                  <td>
                    <span className={"status-badge status-" + order.status}>
                      {getStatusName(order.status)}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {order.status !== "cancelled" && (
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => onCancelOrder(order.id)}
                        >
                          Отменить
                        </button>
                      )}

                      {isManagerOrAdmin && order.status === "new" && (
                        <button
                          type="button"
                          className="btn"
                          onClick={() => onCompleteOrder(order.id)}
                        >
                          Завершить
                        </button>
                      )}

                      {isAdmin && (
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => handleDelete(order.id)}
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
