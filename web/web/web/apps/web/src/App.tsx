import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  UserRound,
  Heart,
  ArrowRight,
  Plus,
  Minus,
  X,
  Menu
} from "lucide-react";

import {
  shopApi,
  formatPrice,
  type Product,
  type Category,
  type Cart
} from "./api";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<Cart>({
    items: [],
    subtotalDirams: 0,
    currency: "TJS"
  });

  const [token, setToken] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [productData, categoryData] = await Promise.all([
          shopApi.getProducts(),
          shopApi.getCategories()
        ]);

        setProducts(productData.products);
        setCategories(categoryData.categories);
      } catch {
        setError("Не удалось загрузить каталог.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  useEffect(() => {
    const telegram = (window as any).Telegram?.WebApp;
    const initData = telegram?.initData;

    if (!initData) return;

    telegram.ready();
    telegram.expand();

    shopApi.loginWithTelegram(initData)
      .then(async (result) => {
        const accessToken = result.tokens.accessToken;
        setToken(accessToken);

        const data = await shopApi.getCart(accessToken);
        setCart(data);
      })
      .catch(() => {
        setError("Не удалось подключиться к Telegram.");
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      !category || product.category_id === category;

    const query = search.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      (product.brand_name || "").toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  async function refreshCart() {
    if (!token) return;
    const data = await shopApi.getCart(token);
    setCart(data);
  }

  async function addToCart(productId: string) {
    if (!token) {
      setError("Откройте магазин через Telegram.");
      return;
    }

    try {
      await shopApi.addToCart(token, productId);
      await refreshCart();
    } catch {
      setError("Не удалось добавить товар в корзину.");
    }
  }

  async function changeQuantity(
    itemId: string,
    quantity: number
  ) {
    try {
      if (quantity <= 0) {
        await shopApi.removeCartItem(token, itemId);
      } else {
        await shopApi.updateCartItem(
          token,
          itemId,
          quantity
        );
      }

      await refreshCart();
    } catch {
      setError("Не удалось изменить количество.");
    }
  }

  function toggleFavorite(id: string) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <button className="icon-button">
          <Menu size={21} />
        </button>

        <div className="brand">
          <span className="brand-name">IBROHIM</span>
          <span className="brand-subtitle">
            LUXURY SHOP
          </span>
        </div>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setShowProfile(true)}
          >
            <UserRound size={21} />
          </button>

          <button
            className="icon-button cart-button"
            onClick={() => setShowCart(true)}
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              THE NEW COLLECTION
            </span>

            <h1>
              Стиль.
              <br />
              Без компромиссов.
            </h1>

            <p>
              Откройте коллекцию товаров,
              созданных для вашего образа жизни.
            </p>

            <button
              className="hero-button"
              onClick={() => {
                setCategory("");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({
                    behavior: "smooth"
                  });
              }}
            >
              ОТКРЫТЬ КАТАЛОГ
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section
          className="catalog-section"
          id="catalog"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                CURATED FOR YOU
              </span>
              <h2>Наш каталог</h2>
            </div>
          </div>

          <div className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Поиск товаров и брендов"
            />
          </div>

          <div className="categories">
            <button
              className={`category-chip ${
                !category ? "active" : ""
              }`}
              onClick={() => setCategory("")}
            >
              Все
            </button>

            {categories.map((item) => (
              <button
                key={item.id}
                className={`category-chip ${
                  category === item.id
                    ? "active"
                    : ""
                }`}
                onClick={() => setCategory(item.id)}
              >
                {item.name_ru}
              </button>
            ))}
          </div>

          <div className="products-heading">
            <h3>Выбор редакции</h3>
            <span>
              {filteredProducts.length} товаров
            </span>
          </div>

          {loading && <p>Загрузка каталога...</p>}

          {error && (
            <div className="empty-state">
              <p>{error}</p>
              <button onClick={() => setError("")}>
                Закрыть
              </button>
            </div>
          )}

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article
                className="product-card"
                key={product.id}
              >
                <div className="product-image-wrap">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="product-image"
                    />
                  ) : (
                    <div className="product-image" />
                  )}

                  <button
                    className={`favorite-button ${
                      favorites.includes(product.id)
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      toggleFavorite(product.id)
                    }
                  >
                    <Heart
                      size={18}
                      fill={
                        favorites.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-brand">
                    {product.brand_name || "IBROHIM"}
                  </span>

                  <h4>{product.name}</h4>

                  <div className="product-bottom">
                    <strong>
                      {formatPrice(
                        product.price_dirams
                      )}
                    </strong>

                    <button
                      className="add-button"
                      onClick={() =>
                        addToCart(product.id)
                      }
                    >
                      <Plus size={19} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!loading &&
            !error &&
            filteredProducts.length === 0 && (
              <div className="empty-state">
                Товары не найдены.
              </div>
            )}
        </section>
      </main>

      <nav className="bottom-nav">
        <button className="nav-item active">
          <ShoppingBag size={21} />
          <span>Магазин</span>
        </button>

        <button
          className="nav-item"
          onClick={() => setShowCart(true)}
        >
          <ShoppingBag size={21} />
          <span>Корзина ({cartCount})</span>
        </button>

        <button
          className="nav-item"
          onClick={() => setShowProfile(true)}
        >
          <UserRound size={21} />
          <span>Профиль</span>
        </button>
      </nav>

      {showCart && (
        <div
          className="modal-backdrop"
          onClick={() => setShowCart(false)}
        >
          <section
            className="side-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modal-header">
              <h2>Моя корзина</h2>

              <button
                className="icon-button"
                onClick={() => setShowCart(false)}
              >
                <X size={22} />
              </button>
            </div>

            {cart.items.length === 0 ? (
              <p className="empty-state">
                Ваша корзина пока пуста.
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.items.map((item) => (
                    <div
                      className="cart-item"
                      key={item.id}
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      )}

                      <div className="cart-item-info">
                        <strong>{item.name}</strong>

                        <span>
                          {formatPrice(
                            item.price_dirams
                          )}
                        </span>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(
                                item.id,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus size={15} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(
                                item.id,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Итого</span>
                  <strong>
                    {formatPrice(
                      cart.subtotalDirams
                    )}
                  </strong>
                </div>

                <p>
                  Оплата наличными при получении.
                </p>

                <button
                  className="checkout-button"
                  disabled
                >
                  ОФОРМЛЕНИЕ ЗАКАЗА
                </button>
              </>
            )}
          </section>
        </div>
      )}

      {showProfile && (
        <div
          className="modal-backdrop"
          onClick={() => setShowProfile(false)}
        >
          <section
            className="side-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modal-header">
              <h2>Мой профиль</h2>

              <button
                className="icon-button"
                onClick={() =>
                  setShowProfile(false)
                }
              >
                <X size={22} />
              </button>
            </div>

            <div className="profile-content">
              <UserRound size={42} />
              <h3>Добро пожаловать!</h3>
              <p>
                Откройте магазин через Telegram,
                чтобы управлять своей корзиной.
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
