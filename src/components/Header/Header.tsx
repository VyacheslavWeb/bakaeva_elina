import { NavLink } from "react-router-dom";
import "./Header.css";

export const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="header__inner">
                    <NavLink className="header__logo" to="/">
                        <div>
                            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"></path></svg>
                        </div>
                        <p>
                            Элина Бакаева
                            <span>LegalTech</span>
                        </p>
                    </NavLink>

                    <nav className="header__nav">
                        <ul className="header__list">
                            <li className="header__item">
                                <NavLink to="/#about">Обо мне</NavLink>
                            </li>
                            <li className="header__item">
                                <NavLink to="/#projects">Проекты</NavLink>
                            </li>
                            <li className="header__item">
                                <NavLink to="/#skills">Компетенции</NavLink>
                            </li>
                            <li className="header__item">
                                <NavLink to="/#experience">Опыт</NavLink>
                            </li>
                        </ul>
                    </nav>

                    <NavLink className="header__link" to="/#contacts">
                        Связаться
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
                    </NavLink>
                </div>
            </div>
        </header>
    );
};