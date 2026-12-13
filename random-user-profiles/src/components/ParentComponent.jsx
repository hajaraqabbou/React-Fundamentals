import { useState } from "react";
import UserDetails from "./UserDetails";

function ParentComponent() {
  const [userSeed, setUserSeed] = useState("initial");

  return (
    <div className="container">
      <h1>User Details</h1>
      <p className="subtitle">
        Discover random profiles around the world.
      </p>

      <UserDetails key={userSeed} userSeed={userSeed} />

      <button
        onClick={() =>
          setUserSeed(Math.random().toString(36))
        }
      >
        Next Random User
      </button>
    </div>
  );
}

export default ParentComponent;