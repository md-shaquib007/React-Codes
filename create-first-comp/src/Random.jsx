function Random() {
  let rand = Math.random() * 100;
  return (
    <h3 style={{ "background-color": "#776691" }}>
      the random number is : {Math.round(rand)}
    </h3>
  );
}

export default Random;
