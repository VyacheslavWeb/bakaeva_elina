import "./Footer.css";

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__inner">
                    <a className="header__logo" href="/">
                        <div>
                            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"></path></svg>
                        </div>
                        <p>
                            Элина Бакаева
                            <span>LegalTech</span>
                        </p>
                    </a>

                    <nav className="footer__nav">
                        <ul className="header__list">
                            <li className="header__item">
                                <a href="#about">Обо мне</a>
                            </li>
                            <li className="header__item">
                                <a href="#works">Проекты</a>
                            </li>
                            <li className="header__item">
                                <a href="#skills">Компетенции</a>
                            </li>
                            <li className="header__item">
                                <a href="#experience">Опыт</a>
                            </li>
                        </ul>
                    </nav>

                    <a className="footer__link" href="#header">
                        Наверх
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14m-5-5 5 5 5-5"></path></svg>
                    </a>
                </div>
            </div>
        </footer>
    );
};