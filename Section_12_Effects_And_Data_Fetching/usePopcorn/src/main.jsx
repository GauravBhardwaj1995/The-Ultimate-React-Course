import "./index.css";

import App from "./App";
import ReactDOM from "react-dom/client";

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(<App />);

// -----------------------------------------------

// import "./index.css";

// import App from "./App";
// import React from "react";
// import ReactDOM from "react-dom/client";

// const container = document.getElementById("root");
// const root = ReactDOM.createRoot(container);
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// );

// // -----------------------------------------------

// import React, { useState } from "react";

// import ReactDOM from "react-dom/client";
// import StarRating from "./StarRating";

// function Test() {
//   const [movieRating, setMovieRating] = useState(0);

//   return (
//     <>
//       <h2>Test Component</h2>
//       <StarRating maxRating={10} color="blue" onMovieRating={setMovieRating} />
//       <h3>This movie was rated {movieRating} stars.</h3>
//     </>
//   );
// }

// const container = document.getElementById("root");
// const root = ReactDOM.createRoot(container);
// root.render(
//   <React.StrictMode>
//     <StarRating defaultRating={3} />
//     <StarRating maxRating={"Excellent"} />
//     <StarRating
//       maxRating={5}
//       messages={["Terrible", "Bad", "Okey", "Good", "Amazing"]}
//     />
//     <StarRating maxRating={10} size={24} color="darkred" className="test" />

//     <Test />
//   </React.StrictMode>,
// );
