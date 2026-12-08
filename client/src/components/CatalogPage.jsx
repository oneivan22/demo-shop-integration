import ProductCard from "./ProductCard.jsx";

export default function CatalogPage({
  title,
  products,
  categories,
  user,
  search,
  onSearchChange,
  categoryId,
  onCategoryChange,
  sortBy,
  onSortChange,
  onSelectProduct,
  loading,
  error,
}) {
  return (
    <div>
      <div className="page-bar">
        <h1>{title}</h1>
      </div>

      {user && (
        <div className="filters-bar">
          <input
            className="input"
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск по названию и описанию..."
          />

          <select
            className="select"
            value={categoryId}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="">Без сортировки</option>
            <option value="price_asc">Цена: по возрастанию</option>
            <option value="price_desc">Цена: по убыванию</option>
          </select>
        </div>
      )}

      {loading && <div className="panel loading-text">Загрузка...</div>}

      {error && <div className="panel field-error">{error}</div>}

      {!loading && !error && products.length === 0 && (
        <div className="panel empty-state">
          Ничего не найдено. Измените поиск или категорию.
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="catalog-list">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
