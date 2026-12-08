import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Notification from "./components/Notification.jsx";
import CatalogPage from "./components/CatalogPage.jsx";
import LoginPage from "./components/LoginPage.jsx";
import ProductDetailPage from "./components/ProductDetailPage.jsx";
import OrdersPage from "./components/OrdersPage.jsx";
import {
  login as loginRequest,
  getCategories,
  getProducts,
  getProduct,
  getOrders,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from "./services/api.js";
import { loadUser, saveUser, clearUser } from "./services/storage.js";

const COMPANY_NAME = "ООО «Шаг вперёд»";

const PAGE_TITLES = {
  catalog: COMPANY_NAME + " - Каталог товаров",
  login: COMPANY_NAME + " - Вход в систему",
  detail: COMPANY_NAME + " - Карточка товара",
  orders: COMPANY_NAME + " - Управление заказами",
};

export default function App() {
  const [user, setUser] = useState(loadUser);
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [screen, setScreen] = useState("catalog");
  const [prevScreen, setPrevScreen] = useState("catalog");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orders, setOrders] = useState([]);

  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const [productsError, setProductsError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");
  const [productError, setProductError] = useState("");
  const [ordersError, setOrdersError] = useState("");

  const [productsVersion, setProductsVersion] = useState(0);
  const [ordersVersion, setOrdersVersion] = useState(0);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    document.title = PAGE_TITLES[screen] || COMPANY_NAME;
  }, [screen]);

  useEffect(() => {
    let cancelled = false;

    getCategories()
      .then((data) => {
        if (!cancelled) {
          setCategories(data);
          setCategoriesError("");
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setCategoriesError(error.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      setLoadingProducts(true);
      setProductsError("");

      try {
        const data = await getProducts({
          search,
          categoryId,
          sort: sortBy,
        });

        if (!cancelled) {
          setProducts(data);
        }
      } catch (error) {
        if (!cancelled) {
          setProductsError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLoadingProducts(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, categoryId, sortBy, user, productsVersion]);

  useEffect(() => {
    if (screen !== "detail" || !selectedProductId) {
      return;
    }

    let cancelled = false;
    setLoadingProduct(true);
    setProductError("");
    setSelectedProduct(null);

    getProduct(selectedProductId)
      .then((data) => {
        if (!cancelled) {
          setSelectedProduct(data);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setProductError(error.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingProduct(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [screen, selectedProductId, productsVersion]);

  useEffect(() => {
    if (screen !== "orders" || !user) {
      return;
    }

    let cancelled = false;
    setLoadingOrders(true);
    setOrdersError("");

    getOrders(user.id)
      .then((data) => {
        if (!cancelled) {
          setOrders(data);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setOrdersError(error.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingOrders(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [screen, user, ordersVersion]);

  const navigateTo = (nextScreen) => {
    setPrevScreen(screen);
    setScreen(nextScreen);
  };

  const handleBack = () => {
    setScreen(prevScreen);
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    const value = loginInput.trim();

    if (!value) {
      setLoginError("Введите логин.");
      return;
    }

    setLoginLoading(true);
    setLoginError("");

    try {
      const data = await loginRequest(value);
      setUser(data);
      saveUser(data);
      setLoginInput("");
      setPrevScreen("catalog");
      setScreen("catalog");
      setNotice({
        type: "info",
        title: "Вход выполнен",
        message: "Добро пожаловать, " + data.fullName + ".",
      });
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    clearUser();
    setUser(null);
    setLoginInput("");
    setLoginError("");
    setSearch("");
    setCategoryId("");
    setSortBy("");
    setSelectedProductId(null);
    setSelectedProduct(null);
    setOrders([]);
    setPrevScreen("catalog");
    setScreen("catalog");
    setNotice(null);
  };

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    navigateTo("detail");
  };

  const handleCreateOrder = async (productId, quantity) => {
    if (!user) {
      throw new Error("Войдите, чтобы оформить заказ.");
    }

    await createOrder(user.id, productId, quantity);

    setNotice({
      type: "info",
      title: "Заказ оформлен",
      message: "Заказ успешно создан.",
    });

    setProductsVersion((value) => value + 1);
    setOrdersVersion((value) => value + 1);

    try {
      const freshProduct = await getProduct(productId);
      setSelectedProduct(freshProduct);
    } catch {
      setProductError("");
    }
  };

  const handleCancelOrder = async (orderId) => {
    try {
      await updateOrderStatus(user.id, orderId, "cancelled");
      setNotice({
        type: "warning",
        title: "Заказ отменён",
        message: "Остаток товара возвращён.",
      });
      setOrdersVersion((value) => value + 1);
      setProductsVersion((value) => value + 1);
    } catch (error) {
      setNotice({
        type: "error",
        title: "Ошибка",
        message: error.message,
      });
    }
  };

  const handleCompleteOrder = async (orderId) => {
    try {
      await updateOrderStatus(user.id, orderId, "completed");
      setNotice({
        type: "info",
        title: "Статус изменён",
        message: "Заказ завершён.",
      });
      setOrdersVersion((value) => value + 1);
    } catch (error) {
      setNotice({
        type: "error",
        title: "Ошибка",
        message: error.message,
      });
    }
  };

  const handleDeleteOrder = async (orderId) => {
    try {
      await deleteOrder(user.id, orderId);
      setNotice({
        type: "info",
        title: "Заказ удалён",
        message: "Заказ удалён из списка.",
      });
      setOrdersVersion((value) => value + 1);
    } catch (error) {
      setNotice({
        type: "error",
        title: "Ошибка",
        message: error.message,
      });
    }
  };

  return (
    <div>
      <Header
        companyName={COMPANY_NAME}
        user={user}
        onCatalog={() => navigateTo("catalog")}
        onOrders={() => navigateTo("orders")}
        onLogin={() => navigateTo("login")}
        onLogout={handleLogout}
      />

      <main className="container">
        <Notification notice={notice} onClose={() => setNotice(null)} />

        {screen === "login" && (
          <LoginPage
            loginInput={loginInput}
            onLoginInputChange={setLoginInput}
            onSubmit={handleLogin}
            onBack={() => setScreen("catalog")}
            error={loginError}
            loading={loginLoading}
          />
        )}

        {screen === "catalog" && (
          <CatalogPage
            title="Каталог обуви"
            products={products}
            categories={categories}
            user={user}
            search={search}
            onSearchChange={setSearch}
            categoryId={categoryId}
            onCategoryChange={setCategoryId}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onSelectProduct={handleSelectProduct}
            loading={loadingProducts}
            error={productsError || categoriesError}
          />
        )}

        {screen === "detail" && (
          <ProductDetailPage
            product={selectedProduct}
            user={user}
            loading={loadingProduct}
            error={productError}
            onBack={handleBack}
            onCreateOrder={handleCreateOrder}
          />
        )}

        {screen === "orders" && user && (
          <OrdersPage
            orders={orders}
            user={user}
            loading={loadingOrders}
            error={ordersError}
            onBack={() => setScreen("catalog")}
            onCancelOrder={handleCancelOrder}
            onCompleteOrder={handleCompleteOrder}
            onDeleteOrder={handleDeleteOrder}
          />
        )}
      </main>
    </div>
  );
}
