import { useState } from "react";
import "./App.css";
import { UserProfile } from "./UserProfile";
import Brazz from "./UserComponent";
import { UserBio } from "./UserComponent";
import { MyForm } from "./MyForm";

const App = () => {
  const [counter, setCounter] = useState(10);

  const increase = () => {
    setCounter(counter + 1);
  };
  const decrease = () => {
    setCounter(counter - 1);
  };

  return (
    <div
    // className="user-page"
    >
      {/* <UserProfile /> */}
      {/* <div>{counter}</div>
      {/* <Brazz nameProps={name} bio={bio} /> */}
      {/* <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button> */}

      {/* <UserBio /> */}
      <MyForm />
    </div>
  );
};

export default App;
