// import { useState } from "react";

// function DateCounter() {
//   const [count, setCount] = useState(0);
//   const [step, setStep] = useState(1);

//   // This Mutates The Date Object.

//   const date = new Date("june 21 2027");
//   date.setDate(date.getDate() + count);

//   const decrement = function () {
//     // setCount((count) => count - 1);
//     setCount((count) => count - step);
//   };

//   const Increment = function () {
//     // setCount((count) => count + 1);
//     setCount((count) => count + step);
//   };

//   const defineCount = function (event) {
//     setCount(Number(event.target.value));
//   };

//   const defineStep = function (event) {
//     setStep(Number(event.target.value));
//   };

//   const reset = function () {
//     setCount(0);
//     setStep(1);
//   };

//   return (
//     <div className="counter">
//       <div>
//         <input
//           type="range"
//           min="0"
//           max="10"
//           value={step}
//           onChange={defineStep}
//         />
//         <span>{step}</span>
//       </div>

//       <div>
//         <button onClick={decrement}>-</button>
//         <input value={count} onChange={defineCount} />
//         <button onClick={Increment}>+</button>
//       </div>

//       <p>{date.toDateString()}</p>

//       <div>
//         <button onClick={reset}>Reset</button>
//       </div>
//     </div>
//   );
// }

// export default DateCounter;

// ----------------------------------------------------

import { useReducer } from "react";

const initialState = { count: 0, step: 1 };

function reducer(state, action) {
  console.log(state, action);

  // if (action.type === "inc") return state + action.payload;
  // if (action.type === "dec") return state + action.payload;
  // if (action.type === "setCount") return action.payload;

  // if (action.type === "inc") return state + 1;
  // if (action.type === "dec") return state - 1;
  // if (action.type === "setCount") return action.payload;

  switch (action.type) {
    case "inc":
      return { ...state, count: state.count + state.step };

    case "dec":
      return { ...state, count: state.count - state.step };

    case "setCount":
      return { ...state, count: action.payload };

    case "setStep":
      return { ...state, step: action.payload };

    // case "reset":
    //   return { count: 0, step: 1 };

    case "reset":
      return initialState;

    default:
      throw new Error("Unknown Action Type ....");
  }

  // return state + action;
}

function DateCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { count, step } = state;

  // This Mutates The Date Object.

  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  const decrement = function () {
    // dispatch(-1);
    // dispatch({ type: "dec", payload: -1 });
    dispatch({ type: "dec" });
  };

  const Increment = function () {
    // dispatch(1);
    // dispatch({ type: "inc", payload: 1 });
    dispatch({ type: "inc" });
  };

  const defineCount = function (event) {
    // dispatch(Number(event.target.value));

    dispatch({ type: "setCount", payload: Number(event.target.value) });
  };

  const defineStep = function (event) {
    // setStep(Number(event.target.value));

    dispatch({ type: "setStep", payload: Number(event.target.value) });
  };

  const reset = function () {
    dispatch({ type: "reset" });
  };

  return (
    <div className="counter">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={defineStep}
        />
        <span>{step}</span>
      </div>

      <div>
        <button onClick={decrement}>-</button>
        <input value={count} onChange={defineCount} />
        <button onClick={Increment}>+</button>
      </div>

      <p>{date.toDateString()}</p>

      <div>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default DateCounter;
