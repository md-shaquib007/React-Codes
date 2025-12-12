import Items from "./Items";

const FoodItems = ({ items }) => {
  return (
    <>
      <ul className="list-group ">
        {items.map((item) => (
          <Items key={item} listItems={item}></Items>
        ))}
      </ul>
    </>
  );
};

export default FoodItems;
