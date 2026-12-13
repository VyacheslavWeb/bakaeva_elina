import "./Header.css";

export const Header = () => {
    return (
        <header className="header" id="header">
            <div className="container">
                <div className="header__inner">
                    <a className="header__logo" href="/">
                        <div>
                            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"></path></svg>
                        </div>
                        <p>
                            Элина Бакаева
                            <span>LegalTech</span>
                        </p>
                    </a>

                    <nav className="header__nav">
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

                    <a className="header__link" href="/#contacts">
                        Связаться
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                    </a>
                </div>
            </div>
        </header>
    );
};