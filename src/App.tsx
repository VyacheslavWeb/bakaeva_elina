import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { useState } from "react";
import hero_img from "./assets/Hero/img.png";
import "./App.css";

const projects: IProject[] = [
  {
    id: 1,
    title: "TaskFlow",
    text: "Сервис для планирования задач.",
    link: "https://www.behance.net/gallery/250615427/TaskFlow",
    status: "ready",
  },
  {
    id: 2,
    title: "НДА",
    text: "Сайт по настольным играм.",
    link: "#",
    status: "ready",
  },
  {
    id: 3,
    title: "КудаУгодно",
    text: "Сервис для проверки поездки перед бронированием билетов.",
    link: "https://kydaygodno.ru/",
    status: "inWork",
  },
];

interface IProject {
  id: number,
  title: string,
  text: string,
  link: string,
  status: "inWork" | "ready",
};

function App() {
  const [isPartnershipModalOpen, setIsPartnershipModalOpen] = useState<boolean>(false);
  const [isPartnershipModalSuccessOpen, setIsPartnershipModalSuccessOpen] = useState<boolean>(false);
  const [nameValue, setNameValue] = useState<string>("");
  const [phoneValue, setPhoneValue] = useState<string>("");
  const [textValue, setTextValue] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [currentTab, setCurrentTab] = useState<"inWork" | "ready" | "all">("all");

  const openPartnershipModal = () => setIsPartnershipModalOpen(true);
  const closePartnershipModal = () => setIsPartnershipModalOpen(false);

  const checkPhone = () => {
    const correctSymbols = "+1234567890";
    for (const char of phoneValue) return correctSymbols.includes(char);
    return true;
  };
  const filteredProjects = currentTab === "all" ? projects : projects.filter(project => project.status === currentTab);

  const submitHandler = () => {
    // Обработка ошибок
    if(nameValue.trim().length < 2 || nameValue.trim().length > 30) {
      setError("Длина имени - от 2 до 30 символов");
      return;
    };
    if(phoneValue.trim().length < 10 || phoneValue.trim().length > 20 || !checkPhone()) {
      setError("Введите корректный номер телефона");
      return;
    };
    if(textValue.trim().length < 10 || textValue.trim().length > 300 || !/^[a-zA-Za-яА-ЯЁё0-9.,?!\s\-:;]+$/u.test(textValue.trim())) {
      setError("Длина описания - от 10 до 200 символов. Текст может содержать русские/анлийские буквы и цифры.");
      return;
    };

    // Отправляем заявку
    setError("");

    const telegramBotToken = import.meta.env.VITE_BOT_TOKEN;
    const chat_id = import.meta.env.VITE_CHAT_ID;
    const text = `
Имя: ${nameValue}
Телефон: ${phoneValue}
Описание задачи:
${textValue}
    `;

    fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id, text })
    })
    .then(response => response.json())
    .then(() => setIsPartnershipModalSuccessOpen(true))
    .catch(error => console.error("Ошибка:", error));
  };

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
                          <a className="hero__projects-link" href="#works">
                            Смотреть проекты
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                          </a>
                          <a className="hero__options-link" href="#partnership">
                            Варианты сотрудничества
                          </a>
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
                            <li className={`works-top__tab ${currentTab === "all" && "active"}`}>
                              <button className="works-top__tab-btn" onClick={() => setCurrentTab("all")}>Все проекты</button>
                            </li>
                            <li className={`works-top__tab ${currentTab === "ready" && "active"}`}>
                              <button className="works-top__tab-btn" onClick={() => setCurrentTab("ready")}>Реализованные</button>
                            </li>
                            <li className={`works-top__tab ${currentTab === "inWork" && "active"}`}>
                              <button className="works-top__tab-btn" onClick={() => setCurrentTab("inWork")}>В работе</button>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <ul className="works__list">
                        {filteredProjects.map(project => (
                          <li className="works__item">
                            {project.id === 1 && <svg className="works__item-svg-1 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-docs" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-docs)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="124" y="38" width="77" height="92" rx="8" transform="rotate(-12 124 38)" fill="#f6efff" stroke="currentColor" stroke-opacity=".55"></rect><rect x="148" y="27" width="76" height="96" rx="8" fill="#fbf8ff" stroke="currentColor"></rect><path d="M162 48h33m-33 11h47m-47 11h38m-38 11h28" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round" stroke-width="2"></path><circle cx="220" cy="105" r="17" fill="currentColor"></circle><path d="m213 105 5 5 9-10" stroke="white" stroke-width="2"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>}
                            {project.id === 2 && <svg className="works__item-svg-2 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-portal" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-portal)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="112" y="34" width="136" height="85" rx="9" fill="#f4fbf8" stroke="currentColor"></rect><path d="M112 51h136m-97 0v68" stroke="currentColor" stroke-opacity=".55"></path><path d="M124 43h2m5 0h2m5 0h2m-15 20h15m-15 9h12m-12 9h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><rect x="161" y="62" width="73" height="18" rx="4" fill="currentColor" fill-opacity=".22"></rect><rect x="161" y="88" width="73" height="19" rx="4" fill="currentColor" fill-opacity=".11"></rect><path d="M170 71h36m-36 26h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>}
                            {project.id === 3 && <svg className="works__item-svg-3 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-registry" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-registry)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="124" y="38" width="112" height="82" rx="9" fill="#fffaf4" stroke="currentColor"></rect><path d="M124 60h112m-88-29v15m64-15v15" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><path d="M144 76h12m13 0h12m13 0h12m-62 12h12m13 0h12m13 0h12m-62 12h12m13 0h12" stroke="currentColor" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"></path><circle cx="224" cy="105" r="17" fill="currentColor"></circle><path d="M224 96v9l6 4" stroke="white" stroke-width="2" stroke-linecap="round"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>}
                            
                            <div className="works__item-content">
                              <div>
                                <span className="works__item-label">{project.status === "inWork" ? "В работе" : "Реализован"}</span>
                                <h4 className="works__item-title">{project.title}</h4>
                                <p className="works__item-text">{project.text}</p>
                              </div>
                              <a className="works__item-btn" href={project.link} target="_blank">
                                Посмотреть
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                              </a>
                            </div>
                          </li>
                        ))}

                        {/* <li className="works__item">
                          <svg className="works__item-svg-1 h-38 w-full" viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="grid-docs" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" stroke="currentColor" stroke-opacity=".12"></path></pattern></defs><path d="M0 0h360v152H0z" fill="url(#grid-docs)"></path><circle cx="180" cy="76" r="57" fill="currentColor" fill-opacity=".08"></circle><rect x="124" y="38" width="77" height="92" rx="8" transform="rotate(-12 124 38)" fill="#f6efff" stroke="currentColor" stroke-opacity=".55"></rect><rect x="148" y="27" width="76" height="96" rx="8" fill="#fbf8ff" stroke="currentColor"></rect><path d="M162 48h33m-33 11h47m-47 11h38m-38 11h28" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round" stroke-width="2"></path><circle cx="220" cy="105" r="17" fill="currentColor"></circle><path d="m213 105 5 5 9-10" stroke="white" stroke-width="2"></path><path d="M93 57h12m-6-6v12m152 29h12m-6-6v12" stroke="currentColor" stroke-opacity=".55" stroke-linecap="round"></path></svg>

                          <div className="works__item-content">
                            <div>
                              <span className="works__item-label">Реализован</span>
                              <h4 className="works__item-title">TaskFlow</h4>
                              <p className="works__item-text">Сервис для планирования задач.</p>
                            </div>
                            <a className="works__item-btn" href="https://www.behance.net/gallery/250615427/TaskFlow" target="_blank">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </a>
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
                            <a className="works__item-btn" href="#">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </a>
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
                            <a className="works__item-btn" href="https://kydaygodno.ru" target="_blank">
                              Подробнее
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"></path></svg>
                            </a>
                          </div>
                        </li> */}
                      </ul>
                    </div>
                  </div>
                </section>
                <section className="partnership-section" id="partnership">
                  <div className="container">
                    <div className="partnership__inner">
                      <h3 className="suptitle">
                        <div></div>
                        03 / Сотрудничество
                      </h3>
                      <h2 className="title partnership__title">Варианты сотрудничества</h2>
                      <p className="text partnership__text">Выберите формат под задачу и этап вашего проекта.</p>
                      <ul className="partnership__list">
                        <li className="partnership__item">
                          <div className="partnership__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 15 9 11m-2 6-3 3m1-6-2-2 4-4h5m0 13 4-4v-5m-1 4c4-3 6-7 6-13-6 0-10 2-13 6l-2 4 5 5 4-2Zm2-8h.01"></path></svg>
                          </div>
                          <h4 className="partnership__item-title">Запуск проекта</h4>
                          <p className="partnership__item-text">От идеи и оценки рисков до плана, команды и первого релиза.</p>
                          <a className="partnership__item-btn" href="#contacts">
                            Обсудить задачу
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                          </a>
                        </li>
                        <li className="partnership__item">
                          <div className="partnership__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3H5v18h14V9l-6-6Zm0 0v6h6M8 13h8m-8 4h6"></path></svg>
                          </div>
                          <h4 className="partnership__item-title">Документация и ТЗ</h4>
                          <p className="partnership__item-text">Сбор требований, подготовка технических заданий, регламентов и инструкций.</p>
                          <a className="partnership__item-btn" href="#contacts">
                            Обсудить задачу
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                          </a>
                        </li>
                        <li className="partnership__item">
                          <div className="partnership__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12a10 10 0 1 1-10-10 10 10 0 0 1 10 10Zm-5 0a5 5 0 1 1-5-5 5 5 0 0 1 5 5Zm-5 0h.01"></path></svg>
                          </div>
                          <h4 className="partnership__item-title">Операционное ведение</h4>
                          <p className="partnership__item-text">Поддержка команды после запуска, приоритизация задач и развитие продукта.</p>
                          <a className="partnership__item-btn" href="#contacts">
                            Обсудить задачу
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>
                <section className="skills-section" id="skills">
                  <div className="container">
                    <div className="skills__inner">
                      <h3 className="suptitle">
                        <div></div>
                        04 / Экспертиза
                      </h3>
                      <h2 className="title skills__title">Компетенции и инструменты</h2>
                      <ul className="skills__list">
                        <li className="skills__item">
                          <div className="skills__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12a10 10 0 1 1-10-10 10 10 0 0 1 10 10Zm-5 0a5 5 0 1 1-5-5 5 5 0 0 1 5 5Zm-5 0h.01"></path></svg>
                          </div>
                          <h4 className="skills__item-title">Проектное управление</h4>
                          <div className="skills__item-opts">
                            <div className="skills__item-opt">
                              <div></div>
                              Планирование сроков и бюджета
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Управление рисками и зависимостями
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Agile, Scrum, Kanban
                            </div>
                          </div>
                        </li>
                        <li className="skills__item">
                          <div className="skills__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8"></path></svg>
                          </div>
                          <h4 className="skills__item-title">Команда и коммуникации</h4>
                          <div className="skills__item-opts">
                            <div className="skills__item-opt">
                              <div></div>
                              Управление кросс-функциональной командой
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Работа с заказчиками и стейкхолдерами
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Фасилитация встреч и ретроспектив
                            </div>
                          </div>
                        </li>
                        <li className="skills__item">
                          <div className="skills__item-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"></path></svg>
                          </div>
                          <h4 className="skills__item-title">Требования и процессы</h4>
                          <div className="skills__item-opts">
                            <div className="skills__item-opt">
                              <div></div>
                              Сбор и анализ требований
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Описание бизнес-процессов
                            </div>
                            <div className="skills__item-opt">
                              <div></div>
                              Техническая и нормативная документация
                            </div>
                          </div>
                        </li>
                      </ul>
                      <div className="skills__cards">
                        <span>Инструменты:</span>
                        <div>
                          <div>Jira</div>
                          <div>Confluence</div>
                          <div>Trello</div>
                          <div>Figma</div>
                          <div>Miro</div>
                          <div>Notion</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="experience-section" id="experience">
                  <div className="container">
                    <div className="experience__inner">
                      <div className="experience__left">
                        <h3 className="suptitle">
                          <div></div>
                          05 / Карьера
                        </h3>
                        <h2 className="title">Опыт работы</h2>
                      </div>
                      <ul className="experience__list">
                        <li className="experience__item">
                          <span className="experience__item-years">2022 — настоящее время</span>
                          <h4 className="experience__item-profession">Lead Project Manager</h4>
                          <span className="experience__item-hint">LegalTech</span>
                          <p className="text experience__item-text">Управление командой разработки поддержки юридических сервисов. Количество - 5 сервисов.</p>
                        </li>
                        <li className="experience__item">
                          <span className="experience__item-years">2021 — 2023</span>
                          <h4 className="experience__item-profession">Project Manager</h4>
                          <span className="experience__item-hint">Корпоративные IT-решения</span>
                          <p className="text experience__item-text">Координация разработки, запуск внутренних сервисов и выстраивание процессов взаимодействия с заказчиками.</p>
                        </li>
                        <li className="experience__item">
                          <span className="experience__item-years">2019 — 2021</span>
                          <h4 className="experience__item-profession">Менеджер сопровождения юридических сервисов</h4>
                          <span className="experience__item-hint">Юридическое сопровождение</span>
                          <p className="text experience__item-text">Сопровождение юридических сервисов, проверка документов и оценка рисков.</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>
                <section className="contacts-section" id="contacts">
                  <div className="container">
                    <div className="contacts__inner">
                      <div className="contacts-top">
                        <div className="contacts-top__left">
                          <h3 className="suptitle contacts__suptitle">
                            <div></div>
                            06 / Контакты
                          </h3>
                          <h2 className="title contacts__title">Давайте обсудим ваш проект</h2>
                          <p className="text contacts__text">Расскажите о задаче, предложении о работе или идее для LegalTech-продукта.</p>
                        </div>
                        <button className="contacts__btn" onClick={openPartnershipModal}>
                          Подготовить запрос
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                        </button>
                      </div>
                      <div className="contacts-bottom">
                        <ul className="contacts__list">
                          <li className="contacts__item">
                            <div className="contacts__item-icon">
                              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v14H3zM3 6l9 7 9-7"></path></svg>
                            </div>
                            <a className="contacts__item-link" href="mailto:kanatovawork@gmail.com">kanatovawork@gmail.com</a>
                          </li>
                          <li className="contacts__item">
                            <div className="contacts__item-icon">
                              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-7.9A2 2 0 0 1 5.6 3h3a2 2 0 0 1 2 1.7l.5 2.7a2 2 0 0 1-.5 2.1l-1.3 1.3a14 14 0 0 0 5.5 5.5l1.3-1.3a2 2 0 0 1 2.1-.5l2.1.4a2 2 0 0 1 1.7 2z"></path></svg>
                            </div>
                            <a className="contacts__item-link" href="tel:+79999999999">+7 999 999 99-99</a>
                          </li>
                          <li className="contacts__item">
                            <div className="contacts__item-icon">
                              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 3-5 18-6-6-4 4v-6L2 11 22 3Zm0 0L7 13m4 2L22 3"></path></svg>
                            </div>
                            <a className="contacts__item-link" href="https://t.me/kanatovawork">@kanatovawork</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {isPartnershipModalOpen && (
                  <div className="partnership-modal modal">
                    <div className="modal__box">
                      {isPartnershipModalSuccessOpen ? (
                        <div className="modal__content">
                          <h2 className="modal__success-title">Отправлено!</h2>
                          <p className="modal__success-text">Спасибо за заявку, ожидайте обратного звонка</p>
                        </div>
                      ) : (
                        <div className="modal__content">
                          <h3 className="suptitle">
                            <div></div>
                            Сотрудничество
                          </h3>
                          <h2 className="title partnership__title">Подготовить запрос</h2>
                          <form className="partnership__form" onSubmit={e => {
                            e.preventDefault();
                            submitHandler();
                          }}>
                            <div className="partnership__block">
                              <span className="partnership__label">Имя</span>
                              <input className="partnership__input" type="text" placeholder="Ваше имя" value={nameValue} onInput={e => setNameValue(e.currentTarget.value)} />
                            </div>
                            <div className="partnership__block">
                              <span className="partnership__label">Телефон</span>
                              <input className="partnership__input" type="text" placeholder="Ваш телефон" value={phoneValue} onInput={e => setPhoneValue(e.currentTarget.value)} />
                            </div>
                            <div className="partnership__block">
                              <span className="partnership__label">Что нужно сделать?</span>
                              <textarea className="partnership__input" placeholder="Описание задачи" rows={5} value={textValue} onInput={e => setTextValue(e.currentTarget.value)}></textarea>
                            </div>
                            {error !== "" && <span className="error">{error}</span>}
                            <button className="partnership__btn" type="submit">Отправить</button>
                          </form>
                        </div>
                      )}

                      <button className="modal__cross" onClick={closePartnershipModal}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>
                      </button>
                    </div>
                  </div>
                )}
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