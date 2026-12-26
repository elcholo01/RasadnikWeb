import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '../../data/productsData';

const ITEMS_PER_PAGE = 12;
const TOTAL_PAGES = Math.ceil(products.length / ITEMS_PER_PAGE);

export async function getStaticPaths() {
  const paths = [];
  for (let p = 2; p <= TOTAL_PAGES; p++) {
    paths.push({ params: { page: String(p) } });
  }
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const page = parseInt(params.page, 10);
  if (!Number.isInteger(page) || page < 2 || page > TOTAL_PAGES) {
    return { notFound: true };
  }
  const start = (page - 1) * ITEMS_PER_PAGE;
  const pageProducts = products.slice(start, start + ITEMS_PER_PAGE);
  return { props: { page, pageProducts, totalPages: TOTAL_PAGES } };
}

const ProductsPage = ({ page, pageProducts, totalPages }) => {
  const canonicalUrl = `https://rasadniktilija.rs/products/${page}`;
  const pageTitle = `Sadnice na prodaju – strana ${page}/${totalPages} | Rasadnik Tilija`;
  const metaDesc = `Pregled sadnica iz Rasadnika Tilija, strana ${page} od ${totalPages}. Četinari, lišćari, šiblje, perene i živa ograda uz dostavu širom Srbije.`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        {page > 2 && <link rel="prev" href={page === 2 ? 'https://rasadniktilija.rs/products' : `https://rasadniktilija.rs/products/${page - 1}`} />}
        {page === 2 && <link rel="prev" href="https://rasadniktilija.rs/products" />}
        {page < totalPages && <link rel="next" href={`https://rasadniktilija.rs/products/${page + 1}`} />}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content="https://rasadniktilija.rs/images/hero-background.webp" />
      </Head>
      <div className="products-page" style={{ background: 'linear-gradient(135deg, #e0f2f1 0%, #f9fbe7 100%)', minHeight: '100vh', paddingTop: '32px', paddingBottom: '48px' }}>
        <section className="section" style={{ background: 'linear-gradient(135deg, #f9fbe7 0%, #e0f2f1 100%)', borderRadius: 18, boxShadow: '0 8px 32px rgba(44,62,80,0.08)', maxWidth: 900, margin: '0 auto 32px auto', padding: 32 }}>
          <h1 style={{ color: '#2e7d32', fontWeight: 700, textAlign: 'center', marginBottom: 12 }}>Sadnice na prodaju – strana {page}</h1>
          <p style={{ fontSize: '1.1rem', color: '#234d20', textAlign: 'center', marginBottom: 0 }}>Kompletna ponuda sadnica Rasadnika Tilija, strana {page} od {totalPages}.</p>
        </section>

        <section className="section" style={{ background: '#fff', borderRadius: 18, boxShadow: '0 8px 32px rgba(44,62,80,0.08)', maxWidth: 1200, margin: '0 auto', padding: '32px' }}>
          <div className="products-grid-compact">
            {pageProducts.map(product => (
              <Link key={product.id} href={`/sadnice/${product.slug}`} className="product-card-compact">
                <div className="product-image-compact">
                  <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} sizes="(max-width: 640px) 50vw, (max-width: 1200px) 33vw, 25vw" />
                  <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {product.inStock ? 'Na stanju' : 'Nema na stanju'}
                  </span>
                  <div className="card-overlay">Pogledaj detalje →</div>
                </div>
                <div className="product-info-compact">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  {product.sizes && product.sizes.length > 0
                    ? <div className="product-price-badge">{product.sizes[0].price ? `${product.sizes[0].price.toLocaleString()} RSD` : 'Cena na upit'}</div>
                    : product.showPrice
                      ? <div className="product-price-badge">od {product.price.toLocaleString()} RSD</div>
                      : <div className="product-price-badge price-on-request">Cena na upit</div>
                  }
                </div>
              </Link>
            ))}
          </div>

          <nav className="pagination-nav" aria-label="Paginacija sadnica" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 32 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <Link
                key={p}
                href={p === 1 ? '/products' : `/products/${p}`}
                style={{
                  padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 600,
                  border: '2px solid #2e7d32',
                  background: p === page ? '#2e7d32' : '#fff',
                  color: p === page ? '#fff' : '#2e7d32',
                }}
              >
                {p}
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </>
  );
};

export default ProductsPage;
