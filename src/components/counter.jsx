import { useState } from "react";
function Counter() {
  const [user, setUser] = useState({ name: "kriti", age: 18 });
  return (
    <div>
      <h1>
        Counter : {user.age} {user.name}
      </h1>
      <button
        onClick={() => {
            // 1. use a callback within setState to access the previous value
            // 2. spread all the properties of prev object into the new object
            // 3. change the property that u want ot change.
          setUser((prevUser) => ({
            ...prevUser,
            age: prevUser.age + 1,
          }));
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          setUser((prevUser) => ({
            ...prevUser,
            age: prevUser.age - 1,
          }));
        }}
      >
        Decrement
      </button>
      <button onClick={() => setUser(prevUser)}>reset</button>
    </div>
  );
}
export default Counter;
