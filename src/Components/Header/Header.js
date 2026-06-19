import { Link } from "react-router-dom";
import './Header.module.scss';
import Button from "./../UI/Button/Button";
import Input from "./../UI/Input/Input";
import styles from "./Header.module.scss";

function Header() {
    let menu = [
        { pathName: "/", addresName: "Home" },
        { pathName: "about", addresName: "About" },
        { pathName: "contact", addresName: "ContactUs" },
        { pathName: "blog", addresName: "Blog" },
    ];
    let btns = [
        {
            img: "./assets/img/Favorites.svg",
        },
        {
            img: "./assets/img/Cart.svg",
        },
        {
            img: "./assets/img/User.svg",
        },

    ]
    return (
        <header>
            <div className="container">
                <div className={styles.menu}>
                    <div className="logo">
                        <Link to="/">
                            <img src="./assets/img/cyber.svg" alt="Logo" />
                        </Link>
                    </div>
                    <div className={styles.search}>
                        <Button classNameBtn={styles.buttn} btn={<img src="./assets/img/Search.svg" alt="searchIcon" />} />
                        <Input type="text" Input="Search" classNameInput={styles.mainInput} />
                    </div>
                    <nav>
                        <ul>
                            {menu.map((item, index) =>
                                <li key={index}>
                                    <Link to={item.pathName}>{item.addresName}</Link>
                                </li>
                            )}
                        </ul>
                    </nav>
                    <div className={styles.icons}>
                        {btns.map((item , index) =>
                            <Button key={index} classNameBtn={styles.iconBtn} btn={<img src={item.img} alt="icons" />} />
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
