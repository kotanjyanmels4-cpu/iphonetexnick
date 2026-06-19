
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
function Footer() {
    let footerSocial = [
        {
            imgPath: "./assets/img/Twitter.svg"
        },
        {
            imgPath: "./assets/img/Facebook.svg"
        },
        {
            imgPath: "./assets/img/Tiktok.svg"
        },
        {
            imgPath: "./assets/img/Instagram.svg"
        }
    ];
    let services = ["Bonus program", "Gift cards", "Credit and payment", "Service contracts", "Non-cash account", "Payment"];
    let assistance = ["Find an order", "Terms of delivery", "Exchange and return of goods", "Guarantee", "Frequently asked questions", "Frequently asked questions"];
    return (
        <div className={styles.footer}>
            <div className="container">
                <div className={styles.footerBlocks}>
                    <div className={styles.footerFirstBlock}>
                        <div className={styles.footerLogo}>
                            <img src="./assets/img/logo.svg" alt="" />
                            <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
                        </div>
                        <div className={styles.footerSocial}>
                            {footerSocial.map((item, index) =>
                                <Link to="">
                                    <img src={item.imgPath} alt="" />
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className={styles.footerSecondBlock}>
                        <h3>Services</h3>
                        <ul>
                            {services.map((item, index) =>
                                <li>
                                    {item}
                                </li>
                            )}
                        </ul>
                    </div>
                    <div className={styles.footerSecondBlock}>
                        <h3>Assistance to the buyer</h3>
                        <ul>
                            {assistance.map((item, index) =>
                                <li>
                                    {item}
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Footer;
