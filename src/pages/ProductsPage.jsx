import { useMemo, useState } from 'react';
import { Cookie, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        product.name,
        product.shortDescription,
        product.category,
        ...(product.searchTags || []),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [searchTerm, selectedCategory, sortBy]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Todos');
    setSortBy('featured');
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow" style={{ color: '#C58B52' }}>
            Cardápio Completo
          </span>
          <h1 className="page-banner__title">Nossos Cookies Especiais</h1>
          <p className="page-banner__subtitle">
            Explore nossa seleção artesanal de sabores clássicos, recheios
            cremosos e kits presenteáveis feitos diariamente com ingredientes
            selecionados.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="search-box">
              <Search size={18} className="search-box__icon" />
              <input
                type="search"
                className="search-box__input"
                placeholder="Pesquisar cookie, ingrediente ou kit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Pesquisar produtos"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="search-box__clear"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpar pesquisa"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div
              className="category-pills"
              role="group"
              aria-label="Filtrar por categoria"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`category-pill ${
                    selectedCategory === category ? 'category-pill--active' : ''
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="catalog-meta">
            <span>
              Exibindo <strong>{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1
                ? 'produto encontrado'
                : 'produtos encontrados'}
            </span>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Ordenar:</span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar produtos"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="name">Ordem alfabética</option>
              </select>
            </label>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Cookie size={44} color="#C58B52" style={{ margin: '0 auto' }} />
              <h3>Nenhum cookie encontrado</h3>
              <p>
                Não encontramos resultados para &ldquo;{searchTerm}&rdquo; nesta
                categoria.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleResetFilters}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
