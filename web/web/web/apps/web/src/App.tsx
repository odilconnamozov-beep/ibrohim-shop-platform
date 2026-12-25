import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  UserRound,
  Heart,
  ArrowRight,
  SlidersHorizontal,
  Plus,
  Minus,
  X,
  Menu,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
};

const categories = [
  "Все",
  "Мужчинам",
  "Женщинам",
  "Обувь",
  "Электроника",
  "Красота",
  "Дом",
  "Детям",
];

const products: Product[] = [
  {
    id: 1,
    name: "Классическая куртка",
    brand: "PREMIUM COLLECTION",
    category: "Мужчинам",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
    badge: "НОВИНКА",
  },
  {
    id: 2,
    name: "Элегантная сумка",
    brand: "LUXURY STYLE",
    category: "Женщинам",
    price: 620,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
  },
  {
    id: 3,
    name: "Кожаные кроссовки",
    brand: "URBAN EDITION",
    category: "Обувь",
    price: 490,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    badge: "ПОПУЛЯРНОЕ",
  },
  {
    id: 4,
    name: "Наручные часы",
    brand: "TIME COLLECTION",
    category: "Мужчинам",
    price: 1150,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 5,
    name: "Парфюм Signature",
    brand: "EXCLUSIVE",
    category: "Красота",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
  },
  {
    id: 6,
    name: "Современные наушники",
    brand: "TECH COLLECTION",
    category: "Электроника",
    price: 720,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 7,
    name: "Дизайнерское кресло",
    brand: "HOME EDITION",
    category: "Дом",
    price: 1450,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
  },
  {
    id: 8,
    name: "Женские туфли",
    brand: "LADY COLLECTION",
    category: "Обувь",
    price: 560,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700",
  },
];

function App() {
  const [category, setCategory] = useState("Все");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "Все" || product.category === category;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const cartTotal = products.reduce(
    (total, product) =>
      total + product.price * (cart[product.id] || 0),
    0,
  );

  const addToCart = (id: number) => {
    setCart((current) => ({
      ...current,
      [id]: (current[id] || 0) + 1,
    }));
  };

  const removeFromCart = (id: number) => {
    setCart((current) => {
      const next = { ...current };
      if ((next[id] || 0) <= 1) {
        delete next[id];
      } else {
        next[id] -= 1;
      }
      return next;
    });
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <div className="app">
      <header className="topbar">
        <button className="icon-button" aria-label="Меню">
          <Menu size={21} />
        </button>

        <div className="brand">
          <span className="brand-name">IBROHIM</span>
          <span className="brand-subtitle">LUXURY SHOP</span>
        </div>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setShowProfile(true)}
            aria-label="Профиль"
          >
            <UserRound size={21} />
          </button>

          <button
            className="icon-button cart-button"
            onClick={() => setShowCart(true)}
            aria-label="Корзина"
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">THE NEW COLLECTION</span>
            <h1>
              Стиль.
              <br />
              Без компромиссов.
            </h1>
            <p>
              Откройте коллекцию товаров, созданных для вашего
              образа жизни.
            </p>
            <button
              className="hero-button"
              onClick={() => {
                setCategory("Все");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              ОТКРЫТЬ КАТАЛОГ <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="catalog-section" id="catalog">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED FOR YOU</span>
              <h2>Наш каталог</h2>
            </div>
            <button className="filter-button" aria-label="Фильтры">
              <SlidersHorizontal size={19} />
            </button>
          </div>

          <div className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Поиск товаров и брендов"
            />
          </div>

          <div className="categories">
            {categories.map((item) => (
              <button
                key={item}
                className={`category-chip ${
                  category === item ? "active" : ""
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="products-heading">
            <h3>Выбор редакции</h3>
            <span>{filteredProducts.length} товаров</span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />

                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}

                  <button
                    className={`favorite-button ${
                      favorites.includes(product.id) ? "selected" : ""
                    }`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="В избранное"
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
                  <span className="product-brand">{product.brand}</span>
                  <h4>{product.name}</h4>
                  <div className="product-bottom">
                    <strong>{product.price.toLocaleString("ru-RU")} TJS</strong>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product.id)}
                      aria-label="Добавить в корзину"
                    >
                      <Plus size={19} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              Товары не найдены. Попробуйте другой запрос.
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
          <span>Корзина {cartCount > 0 ? `(${cartCount})` : ""}</span>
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
        <div className="modal-backdrop" onClick={() => setShowCart(false)}>
          <section
            className="side-modal"
            onClick={(event) => event.stopPropagation()}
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

            {cartCount === 0 ? (
              <p className="empty-state">Ваша корзина пока пуста.</p>
            ) : (
              <>
                <div className="cart-items">
                  {products
                    .filter((product) => cart[product.id])
                    .map((product) => (
                      <div className="cart-item" key={product.id}>
                        <img src={product.image} alt={product.name} />
                        <div className="cart-item-info">
                          <strong>{product.name}</strong>
                          <span>{product.price} TJS</span>
                          <div className="quantity-control">
                            <button
                              onClick={() => removeFromCart(product.id)}
                            >
                              <Minus size={15} />
                            </button>
                            <span>{cart[product.id]}</span>
                            <button onClick={() => addToCart(product.id)}>
                              <Plus size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="cart-total">
                  <span>Итого</span>
                  <strong>{cartTotal.toLocaleString("ru-RU")} TJS</strong>
                </div>
                <p className="checkout-note">
                  Оплата наличными при получении.
                </p>
                <button className="checkout-button" disabled>
                  ОФОРМЛЕНИЕ ЗАКАЗА СКОРО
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
            className="side-modal profile-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Мой профиль</h2>
              <button
                className="icon-button"
                onClick={() => setShowProfile(false)}
              >
                <X size={22} />
              </button>
            </div>
            <div className="profile-content">
              <UserRound size={42} />
              <h3>Добро пожаловать!</h3>
              <p>
                Войдите через Telegram, чтобы видеть свои заказы
                и управлять профилем.
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
