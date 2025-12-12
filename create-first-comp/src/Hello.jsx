function Hello() {

  let name = "shaquib";
  let fullName = () => {

    return "Md.Shaquib";
  };

  return <h2>Hello, this is {fullName()}</h2>;
}

export default Hello;
