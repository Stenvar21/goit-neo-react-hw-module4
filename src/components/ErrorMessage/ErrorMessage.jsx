import style from "./ErrorMessage.module.css";

const ErrorMessage = ({
  message = "Whoops, something went wrong! Please reload this page!",
}) => {
  return (
    <div className={style.container}>
      <p className={style.text}>{message}</p>
    </div>
  );
};

export default ErrorMessage;
