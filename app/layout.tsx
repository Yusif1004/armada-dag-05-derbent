import React from "react";
import "./globals.css";

export const metadata = {
  title: "Салон мебели «Армада»",
  description:
    "Главная страница микрофронта салона мебели «Армада». Современная оболочка для витрины и других микрофронтов."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <div id="shell-root">
          <header className="shell-header">
            <div className="shell-header-top">
              <div className="shell-logo-block">
                <div className="shell-logo">Армада</div>
                <div className="shell-city">Дербент</div>
              </div>
              <div className="shell-contacts">
                <a href="tel:+79999999999" className="shell-phone">
                  +7 (999) 999-99-99
                </a>
                <span className="shell-worktime">ежедневно с 10:00 до 20:00</span>
              </div>
            </div>

            <nav className="shell-nav">
              <span>Каталог</span>
              <span>Гостиные</span>
              <span>Спальни</span>
              <span>Кухни</span>
              <span>Детские</span>
              <span>Матрасы</span>
              <span>Акции</span>
            </nav>
          </header>

          <main className="shell-main">{children}</main>

          <footer className="shell-footer">
            <div className="shell-footer-inner">
              <div className="shell-footer-col">
                <div className="shell-footer-logo">Армада</div>
                <p className="shell-footer-text">
                  Салон мебели в Дербенте. Помогаем сделать дом уютным:
                  гостиные, спальни, кухни и мягкая мебель.
                </p>
              </div>
              <div className="shell-footer-col">
                <div className="shell-footer-title">Разделы</div>
                <ul>
                  <li>Каталог</li>
                  <li>Акции</li>
                  <li>Доставка и сборка</li>
                </ul>
              </div>
              <div className="shell-footer-col">
                <div className="shell-footer-title">Контакты</div>
                <ul>
                  <li>г. Дербент</li>
                  <li>+7 (999) 999-99-99</li>
                  <li>ежедневно с 10:00 до 20:00</li>
                </ul>
              </div>
            </div>
            <div className="shell-footer-bottom">
              <span>© {new Date().getFullYear()} «Армада»</span>
              <span>Главный микрофронт. Оболочка для витрины и сервисов.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
