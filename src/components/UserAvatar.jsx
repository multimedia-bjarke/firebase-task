import { useState, useEffect } from "react";

export default function UserAvatar({ uid }) {
  const [user, setUser] = useState({});

  useEffect(() => {
    async function getUser() {
      const url = `https://fir-opgave-29-09-25-default-rtdb.europe-west1.firebasedatabase.app/users/${uid}.json`;
      const response = await fetch(url);
      const data = await response.json();
      console.log("User data:", data);
      setUser(data);
    }
    getUser();
  }, [uid]);
  return (
    <div className="Avatar">
      <img
        src={user?.image || "https://placehold.co/50x50.webp"}
        alt={user?.name || "User"}
      />
      <span>
        <h3>{user?.name || "Loading..."}</h3>
        <p>{user?.title || ""}</p>
      </span>
    </div>
  );
}
