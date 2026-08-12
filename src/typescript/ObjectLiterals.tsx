interface Person {
  fullName: string;
  age: number;
  lastName: string;

  address: Address;
}

interface Address {
  country: string;
  houseNo: number;
}

export const ObjectLiterals = () => {
  const person: Person = {
    fullName: "Fernando",
    age: 37,
    lastName: "Herrera",
    address: {
      country: "Canada",
      houseNo: 615,
    },
  };
  return (
    <>
      <h3>Objetos literales</h3>
      {JSON.stringify(person, null, 2)}
    </>
  );
};
