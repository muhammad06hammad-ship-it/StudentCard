import React from "react";
import StudentCard from "./StudentCard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="d-flex justify-content-center">

      <StudentCard name="Ali" course="React" roll="101" />
      <StudentCard name="Sara" course="jQuery" roll="102" />
      <StudentCard name="Ahmed" course="JavaScript" roll="103" />

    </div>
  );
}

export default App;