import styles from "./Input.module.scss"

function Input({Input, classNameInput}) {
  return (
    <div className="Input">
        <input type='text' placeholder={Input} className={classNameInput}/>
    </div>
  );
}

export default Input;
