import { getRoleName } from "../utils/format";

export default function Header({
  companyName,
  user,
  onCatalog,
  onOrders,
  onLogin,
  onLogout,
}) {
  return (
    <header className="app-header">
      <div className="brand" onClick={onCatalog}>
        <img src="/logo.png" alt="Логотип" />
        <div>
          <div className="brand-title">{companyName}</div>
          <div className="brand-subtitle">Система оформления заказов</div>
        </div>
      </div>

      <div className="header-actions">
        {user && (
          <button type="button" className="btn" onClick={onOrders}>
            Заказы
          </button>
        )}

        {user ? (
          <>
            <div className="user-badge">
              <div className="user-fio">{user.fullName}</div>
              <div className="user-role">{getRoleName(user.role)}</div>
            </div>
            <button type="button" className="btn" onClick={onLogout}>
              Выйти
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onLogin}>
            Войти
          </button>
        )}
      </div>
    </header>
  );
}
