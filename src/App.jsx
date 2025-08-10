// Import React (optional in newer React versions, but safe to include)
import React from "react";

// Import your custom components
import Image from "./components/Image"; // Product image
import Name from "./components/Name"; // Product name
import Price from "./components/Price"; // Product price
import Description from "./components/Description"; // Product description
import Youspic from "./components/Youspic";

// Import Bootstrap styles
import "bootstrap/dist/css/bootstrap.min.css";

// First name variable (change to "" to test the "Hello, there!" message)
const firstName = "Yousra";

export default function App() {
  return (
    // Root container wrapping everything
    <div className="bg-black p-4">
      {/* Product Card */}
      <div className="container mt-5">
        <div
          className="card shadow-sm"
          style={{ width: "18rem", margin: "0 auto" }} // Fixed width & centered
        >
          {/* Product image */}
          <Image />

          {/* Card body with centered text */}
          <div className="card-body text-center">
            <Name />
            <Description />
            <Price />
          </div>
        </div>
      </div>

      {/* Greeting Section */}
      <div className="text-center mt-4">
        <h4>Hello, {firstName ? firstName : "there!"}</h4>

        {/* Show image only if firstName is provided */}
        {firstName && (
          <div className="txt-white mt-3">
            <Youspic />
          </div>
        )}
      </div>
    </div>
  );
}
