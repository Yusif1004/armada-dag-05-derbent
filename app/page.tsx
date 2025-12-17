import { ImageCarousel } from "../components/ImageCarousel";

export default function HomePage() {
  return (
    <div className="home-root">
      <section className="hero">
        <div className="hero-text">
          <h1>Мебель, которая делает дом уютнее</h1>
          <p>
            Салон мебели «Армада» в Дербенте — современные гостиные, спальни,
            кухни и мягкая мебель под разные стили интерьера.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Перейти в каталог</button>
            <button className="btn-ghost">Подобрать под ваш интерьер</button>
          </div>
          <div className="hero-meta">
            <span>✓ Рассрочка без переплаты</span>
            <span>✓ Доставка и сборка</span>
          </div>
        </div>
        <div className="hero-banner">
          <div className="hero-banner-tag">подборка недели</div>
          <div className="hero-banner-card">
            <div className="hero-banner-title">Уютная гостиная</div>
            <div className="hero-banner-subtitle">диван + стенка + столик</div>
            <div className="hero-banner-price">от 59 900 ₽</div>
          </div>
        </div>
      </section>

      <ImageCarousel
        slides={[
          {
            id: 1,
            title: "Светлая гостиная в сканди-стиле",
            subtitle: "Модульный диван, стеллаж и журнальный столик"
          },
          {
            id: 2,
            title: "Уютная спальня",
            subtitle: "Кровать с мягким изголовьем, тумбы и шкаф-купе"
          },
          {
            id: 3,
            title: "Современная кухня",
            subtitle: "Гарнитур с барной стойкой и удобной системой хранения"
          }
        ]}
      />

      <section className="section section-grid">
        <header className="section-header">
          <h2>Популярные категории</h2>
          <span className="section-subtitle">
            Основные направления, под которые можно подключать микрофронты
          </span>
        </header>
        <div className="category-grid">
          <article className="category-card">
            <div className="category-title">Гостиные</div>
            <div className="category-desc">Стенки, ТВ-тумбы, столики</div>
          </article>
          <article className="category-card">
            <div className="category-title">Спальни</div>
            <div className="category-desc">Кровати, шкафы, комоды</div>
          </article>
          <article className="category-card">
            <div className="category-title">Кухни</div>
            <div className="category-desc">Гарнитуры под ваши размеры</div>
          </article>
          <article className="category-card">
            <div className="category-title">Мягкая мебель</div>
            <div className="category-desc">Диваны и кресла для отдыха</div>
          </article>
        </div>
      </section>
    </div>
  );
}


