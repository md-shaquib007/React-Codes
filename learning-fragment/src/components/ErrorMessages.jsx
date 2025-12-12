const ErrorMessages = ({ items }) => {
  let message = "Food not available";

  /*
    conditional statement & turnery operator can also be used in place of operator
  */

  return <>{items.length === 0 && <h3>{message}</h3>}</>;
};

export default ErrorMessages;
