"use client";

import React, { useState } from "react";

type Slide = {
  id: number;
  title: string;
  subtitle: string;
};

type ImageCarouselProps = {
  slides: Slide[];
};

export function ImageCarousel({ slides }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const next = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (!slides.length) return null;

  return (
    <section className="section carousel">
      <header className="section-header">
        <h2>Идеи для вашего интерьера</h2>
        <span className="section-subtitle">
          Несколько подборок, чтобы вдохновиться оформлением комнаты
        </span>
      </header>

      <div className="carousel-body">
        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          onClick={prev}
          aria-label="Предыдущая подборка"
        >
          ‹
        </button>

        <div className="carousel-viewport">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {slides.map((slide) => (
              <article key={slide.id} className="carousel-slide">
                <div className="carousel-image" />
                <div className="carousel-text">
                  <div className="carousel-title">{slide.title}</div>
                  <div className="carousel-subtitle">{slide.subtitle}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          onClick={next}
          aria-label="Следующая подборка"
        >
          ›
        </button>
      </div>

      <div className="carousel-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={
              "carousel-dot" +
              (index === currentIndex ? " carousel-dot-active" : "")
            }
            onClick={() => setCurrentIndex(index)}
            aria-label={`Показать слайд ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}


