import Button from "./../../Components/UI/Button/Button";
import Header from "./../../Components/Header/Header";
import Footer from "./../../Components/Footer/Footer";
import styles from "./Home.module.scss";
import { Carousel } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useRef } from "react";

function Home() {
  const slider = useRef(null);

  return (
    <div className={styles.home}>
      <section className={styles.firstSection}>
        <div className="container">
          <div className={styles.firstSectionContent}>
            <div className={styles.texts}>
              <h3>Pro.Beyond.</h3>
              <h1>
                IPhone 14<span>Pro</span>
              </h1>
              <p>Created to change everything for the better. For everyone</p>
              <Button btn="Shop Now" classNameBtn={styles.firstSectionBtn} />
            </div>
            <div className={styles.iphone}>
              <img src="./assets/img/iphone.png" alt="Iphone" />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.secondSection}>
        <div className={styles.secondSectionFirstBlock}>
          <div className={styles.playstation}>
            <img src="./assets/img/PlayStation.png" alt="PlayStation" />
            <div>
              <h2>Playstation 5</h2>
              <p>
                Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O
                will redefine your PlayStation experience.
              </p>
            </div>
          </div>
          <div className={styles.appleProd}>
            <div className={styles.appleProdDiv}>
              <img
                src="./assets/img/hero__gnfk5g59t0qe_xlarge_2x 1.png"
                alt="PlayStation"
              />
              <div>
                <h2>Apple AirPods Max</h2>
                <p>Computational audio. Listen, it's powerful</p>
              </div>
            </div>
            <div className={styles.appleProdDiv}>
              <img src="./assets/img/vision.png" alt="PlayStation" />
              <div>
                <h2>Apple Vision Pro</h2>
                <p>An immersive way to experience entertainment</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.secondSectionSecondBlock}>
          <div className={styles.macDiv}>
            <div>
              <h2>
                Macbook
                <br />
                <span>Air</span>{" "}
              </h2>
              <p>
                The new 15‑inch MacBook Air makes room for more of what you love
                with a spacious Liquid Retina display.
              </p>
              <Button btn="Shop Now" classNameBtn={styles.shopBtn} />
            </div>
            <img src="./assets/img/MacBook.png" alt="PlayStation" />
          </div>
        </div>
      </section>
      <section className={styles.browse}>
      <div className={styles.header}>
        <h2>Browse By Category</h2>

        <div className={styles.arrows}>
          <LeftOutlined onClick={() => slider.current?.prev()} />
          <RightOutlined onClick={() => slider.current?.next()} />
        </div>
      </div>

      <Carousel ref={slider} dots={false}>
        <div>
          <div className={styles.cards}>
            <div className={styles.card}>
              <div className={styles.icon}>    <img src="./assets/img/brophones.png" alt="PlayStation" /></div>
              <p>Phones</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/browhatches.png" alt="PlayStation" /></div>
              <p>Smart Watches</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/procamera.png" alt="PlayStation" /> </div>
               <p>Cameras</p>
             </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/pronaushnik.png" alt="PlayStation" /></div>
              <p>Headphones</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/promon.png" alt="PlayStation" /></div>
              <p>Computers</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/progame.png" alt="PlayStation" /></div>
              <p>Gaming</p>
            </div>
          </div>
        </div>

        <div>
          <div className={styles.cards}>
            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/brophones.png" alt="PlayStation" /></div>
              <p>iPhone</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/browhatches.png" alt="PlayStation" /> </div>
              <p>Apple Watch</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/procamera.png" alt="PlayStation" /></div>
              <p>Canon</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/pronaushnik.png" alt="PlayStation" /></div>
              <p>AirPods</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/promon.png" alt="PlayStation" /></div>
              <p>MacBook</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}><img src="./assets/img/progame.png" alt="PlayStation" /></div>
              <p>PlayStation</p>
            </div>
          </div>
        </div>
      </Carousel>
    </section>
      <section>
        <div className={styles.bestseler}>
          <div className={styles.newarrival}>
            <p>New Arrival</p>
            <p>Bestseller</p>
            <p>Featured Products</p>
          </div>
          <div className={styles.radioone}>
            <div className={styles.iphonepurple}>
              <img src="./assets/img/iphonenew.png" alt="iphone" />
              <h3>Apple iPhone 14 Pro Max</h3>
              <h6> 128GB Deep Purple </h6>
              <p>$900</p>
              <button>Buy Now</button>
            </div>
            <div className={styles.cameraone}>
              <img src="./assets/img/cameraone.png" alt="iphone" />
              <h3>Blackmagic Pocket Cinema </h3>
              <h6> Camera 6k </h6>
              <p>$2535</p>
              <button>Buy Now</button>
            </div>
            <div className={styles.smartone}>
              <img src="./assets/img/smartone.png" alt="iphone" />
              <h3>Apple Watch Series 9 GPS </h3>
              <h6>41mm Starlight Aluminium </h6>
              <p>$399</p>
              <button>Buy Now</button>
            </div>

            <div className={styles.aluminiumone}>
              <img src="./assets/img/aluminiumone.png" alt="iphone" />
              <h3>AirPods Max Silver</h3>
              <h6> Starlight Aluminium </h6>
              <p>$549</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>

        <div className={styles.texnikfor}>
          <div className={styles.iphonepurple}>
            <img src="./assets/img/whatchesgreen.png" alt="iphone" />
            <h3>Samsung Galaxy Watch6 </h3>
            <h6> Classic 47mm Black </h6>
            <p>$369</p>
            <button>Buy Now</button>
          </div>
          <div className={styles.phantom}>
            <img src="./assets/img/phantom.png" alt="iphone" />
            <h3>Galaxy Z Fold5 Unlocked | </h3>
            <h6>256GB | Phantom Black </h6>
            <p>$1799</p>
            <button>Buy Now</button>
          </div>
          <div className={styles.ghrapite}>
            <img src="./assets/img/ghrapite.png" alt="iphone" />
            <h3>Galaxy Buds FE</h3>
            <h6>Graphite </h6>
            <p>$99.99 </p>
            <button>Buy Now</button>
          </div>

          <div className={styles.planshetone}>
            <img src="./assets/img/planshetone.png" alt="iphone" />
            <h3>Apple iPad 9 10.2" 64GB Wi-Fi</h3>
            <h6> Silver (MK2L3) 2021 </h6>
            <p>$398</p>
            <button>Buy Now</button>
          </div>
        </div>
      </section>
      <section>
        <div className={styles.listone}>
          <div className={styles.huawei}>
            <img src="./assets/img/huawei.png" alt="huawei" />
            <h4>Popular Products </h4>
            <p>
              iPad combines a magnificent 10.2-inch
              <br />
              Retina display, incredible performance,
              <br />
              multitasking and ease of use.
            </p>
            <button>Shop Now</button>
          </div>
          <div className={styles.ipodone}>
            <img src="./assets/img/ipodone.png" alt="ipod" />
            <h4>Ipad Pro </h4>
            <p>
              iPad combines a magnificent 10.2-inch
              <br />
              Retina display, incredible performance,
              <br />
              multitasking and ease of use.
            </p>
            <button>Shop Now</button>
          </div>
          <div className={styles.samsungone}>
            <img src="./assets/img/galaxyone.png" alt="samsung" />
            <h4>Samsung Galaxy </h4>
            <p>
              iPad combines a magnificent 10.2-inch
              <br />
              Retina display, incredible performance,
              <br />
              multitasking and ease of use.
            </p>
            <button>Shop Now</button>
          </div>
          <div className={styles.macbookone}>
            <img src="./assets/img/macbookone.png" alt="macbook" />
            <h4>Macbook Pro </h4>
            <p>
              iPad combines a magnificent 10.2-inch
              <br />
              Retina display, incredible performance,
              <br />
              multitasking and ease of use.
            </p>
            <button>Shop Now</button>
          </div>
        </div>
      </section>
      <section className={styles.sectionfore}>
        <p>Discounts up to -50%</p>
        <div className={styles.texniqueone}>
          <div className={styles.cardapple}>
            <div className={styles.cardpro14}>
              <img src="./assets/img/iphone 14.png" alt="bgapple" />
              <h6>Apple iPhone 14 Pro 512GB</h6>
              <h4>Gold (MQ233)</h4>
              <h5>$1437</h5>
              <button>Buy Now</button>
            </div>
          </div>
          <div className={styles.cardapple}>
            <div className={styles.airpods}>
              <img src="./assets/img/airpods.png" alt="bgapple" />
              <h6>AirPods Max Silver</h6>
              <h4>Starlight Aluminium </h4>
              <h5>$549</h5>
              <button>Buy Now</button>
            </div>
          </div>
          <div className={styles.cardapple}>
            <div className={styles.whatches}>
              <img src="./assets/img/whatches.png" alt="whatches" />
              <h6>Apple Watch Series 9 GPS </h6>
              <h4>41mm Starlight Aluminium </h4>
              <h5>$399</h5>
              <button>Buy Now</button>
            </div>
          </div>
          <div className={styles.cardapple}>
            <div className={styles.phongold}>
              <img src="./assets/img/phongold.png" alt="whatches" />
              <h6>Apple iPhone 14 Pro 1TB Gold</h6>
              <h4> (MQ2V3)</h4>
              <h5>$1499</h5>
              <button>Buy Now</button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div>
          <div className={styles.bgapple}>
            <img src="./assets/img/Banner.png" alt="bgapple" />
          </div>
          <div></div>
        </div>
      </section>
    </div>
  );
}

export default Home;
