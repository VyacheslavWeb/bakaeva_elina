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
                <section className="works-section" id="works">
                  <div className="container">
                    <div className="works__inner">
                      <h3 className="suptitle">
                        <div></div>
                        02 / Портфолио
                      </h3>
                      <div className="works-top">
                        <div className="works-top__left">
                          <h2 className="title works__title">Проекты и продукты</h2>
                          <p className="text">Как бизнес-задачи становятся цифровыми решениями.</p>
                        </div>
                        <div className="works-top__right">
                          <ul className="works-top__tabs">
                            <li className="works-top__tab active">
                              <button className="works-top__tab-btn">Все проекты</button>
                            </li>
                            <li className="works-top__tab">
                              <button className="works-top__tab-btn">Реализованные</button>
                            </li>
                            <li className="works-top__tab">
                              <button className="works-top__tab-btn">В работе</button>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <ul className="works__list">
                        <li className="works__item">
                          <svg className="works__item-svg-1 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-docs" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-docs)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="124" y="38" width="77" height="92" rx="8" transform="rotate(-12 124 38)" fill="#f6efff" stroke="currentColor" stroke-opacity=".55"></rect><rect x="148" y="27" width="76" height="96" rx="8" fill="#fbf8ff" stroke="currentColor"></rect><path d="M162 48h33m-33 11h47m-47 11h38m-38 11h28" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round" stroke-width="2"></path><circle cx="220" cy="105" r="17" fill="currentColor"></circle><path d="m213 105 5 5 9-10" stroke="white" stroke-width="2"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>

                          <div className="works__item-content">
                            <div>
                              <span className="works__item-label">Реализован</span>
                              <h4 className="works__item-title">TaskFlow</h4>
                              <p className="works__item-text">Сервис для планирования задач.</p>
                            </div>
                            <button className="works__item-btn">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </button>
                          </div>
                        </li>
                        <li className="works__item">
                          <svg className="works__item-svg-2 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-portal" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-portal)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="112" y="34" width="136" height="85" rx="9" fill="#f4fbf8" stroke="currentColor"></rect><path d="M112 51h136m-97 0v68" stroke="currentColor" stroke-opacity=".55"></path><path d="M124 43h2m5 0h2m5 0h2m-15 20h15m-15 9h12m-12 9h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><rect x="161" y="62" width="73" height="18" rx="4" fill="currentColor" fill-opacity=".22"></rect><rect x="161" y="88" width="73" height="19" rx="4" fill="currentColor" fill-opacity=".11"></rect><path d="M170 71h36m-36 26h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>

                          <div className="works__item-content">
                            <div>
                              <span className="works__item-label">Реализован</span>
                              <h4 className="works__item-title">НДА</h4>
                              <p className="works__item-text">Сайт по настольным играм.</p>
                            </div>
                            <button className="works__item-btn">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </button>
                          </div>
                        </li>
                        <li className="works__item">
                          <svg className="works__item-svg-3 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-registry" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-registry)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="124" y="38" width="112" height="82" rx="9" fill="#fffaf4" stroke="currentColor"></rect><path d="M124 60h112m-88-29v15m64-15v15" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M144 76h12m13 0h12m13 0h12m-62 12h12m13 0h12m13 0h12m-62 12h12m13 0h12" stroke="currentColor" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"></path><circle cx="224" cy="105" r="17" fill="currentColor"></circle><path d="M224 96v9l6 4" stroke="white" stroke-width="2" stroke-linecap="round"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>

                          <div className="works__item-content">
                            <div>
                              <span className="works__item-label">В работе</span>
                              <h4 className="works__item-title">КудаУгодно</h4>
                              <p className="works__item-text">Сервис для проверки поездки перед бронированием билетов.</p>
                            </div>
                            <button className="works__item-btn">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </button>
                          </div>
                        </li>
                      </ul>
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