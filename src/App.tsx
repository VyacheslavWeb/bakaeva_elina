import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import hero_img from "./assets/Hero/img.png";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <main className="main">
          <Routes>
            <Route path="/" element={
              <>
                <section className="hero-section" id="hero">
                  <div className="container">
                    <div className="hero__inner">
                      <div className="hero__content">
                        <span className="hero__hint">IT Project Manager · LegalTech</span>
                        <h1 className="hero__title">
                          Элина
                          <br />
                          <span>Бакаева</span>
                        </h1>
                        <p className="hero__text">
                          Управляю IT-проектами в сфере LegalTech. Беру на себя работу с заказчиками, планирование задач и управление сроками.
                        </p>
                        <div className="hero__links">
                          <NavLink className="hero__projects-link" to="/#projects">
                            Смотреть проекты
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                          </NavLink>
                          <NavLink className="hero__options-link" to="/#options">
                            Варианты сотрудничества
                          </NavLink>
                        </div>
                        <p className="hero__status">
                          <div></div>
                          Открыта к новым проектам
                        </p>
                      </div>
                      <div className="hero__img-wrapper">
                        <img className="hero__img" src={hero_img} alt="Элина" />
                        <div className="hero__img-info">
                          <h3>LegalTech</h3>
                          <p>Моя специализация</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="about-section" id="about">
                  <div className="container">
                    <div className="about__inner">
                      <div className="about__left">
                        <h3 className="suptitle">
                          <div></div>
                          01 / Обо мне
                        </h3>
                        <h2 className="title about__title">
                          Помогаю запускать
                          <br />
                          масштабные проекты
                        </h2>
                        <p className="text">
                          Я Project Manager с опытом управления кросс-функциональными командами. Начинала с бизнес-анализа, а сейчас веду LegalTech-проекты: общаюсь с клиентами, управляю командой и распределяю задачи.
                          <br />
                          <br />
                          Мой подход — сначала разобраться в процессе и потребностях людей, затем определить критерии успеха и двигаться небольшими, проверяемыми шагами.
                        </p>
                      </div>
                      <div className="about__right">
                        <ul className="about__list">
                          <li className="about__item">
                            <div className="about__item-top">
                              <h4 className="about__item-value">6+</h4>
                              <div className="about__item-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18v13H3zM8 7V4h8v3M3 12a20 20 0 0 0 18 0m-9 0v3"></path></svg>
                              </div>
                            </div>
                            <p className="about__item-text">лет в управлении проектами</p>
                          </li>
                          <li className="about__item">
                            <div className="about__item-top">
                              <h4 className="about__item-value">15+</h4>
                              <div className="about__item-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"></path></svg>
                              </div>
                            </div>
                            <p className="about__item-text">проектов в IT и LegalTech</p>
                          </li>
                          <li className="about__item">
                            <div className="about__item-top">
                              <h4 className="about__item-value">99%</h4>
                              <div className="about__item-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16M8 15l4-4 3 2 5-6m-4 0h4v4"></path></svg>
                              </div>
                            </div>
                            <p className="about__item-text">довольных клиентов</p>
                          </li>
                          <li className="about__item">
                            <div className="about__item-top">
                              <h4 className="about__item-value">40+</h4>
                              <div className="about__item-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8"></path></svg>
                              </div>
                            </div>
                            <p className="about__item-text">участников в командах</p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            } />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;