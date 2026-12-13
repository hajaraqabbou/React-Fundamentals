import { useState, useEffect } from "react";
import axios from "axios";

function UserDetails({ userSeed }) {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUserData() {
      try {
        const response = await axios.get(
          `https://randomuser.me/api/?seed=${userSeed}`,
          { signal: controller.signal }
        );

        setUserData(response.data.results[0]);
      } catch (error) {
        if (!axios.isCancel(error)) {
          setError("Impossible de charger le profil.");
        }
      }
    }

    fetchUserData();

    return () => controller.abort();
  }, [userSeed]);

  if (error) return <p>{error}</p>;

  if (!userData) return <p>Chargement...</p>;

  return (
    <div className="user-card">
      <img
        src={userData.picture.large}
        alt="User"
      />

      <h2>
        {userData.name.first} {userData.name.last}
      </h2>

      <p>Email: {userData.email}</p>
      <p>Phone: {userData.phone}</p>
    </div>
  );
}

export default UserDetails;