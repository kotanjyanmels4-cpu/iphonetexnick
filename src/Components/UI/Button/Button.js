import styles from "./Button.module.scss"

function Button({btn, classNameBtn}) {
  return (
    <div className="Btn">
        <button className={classNameBtn}>{btn}</button>
    </div>
  );
}

export default Button;
