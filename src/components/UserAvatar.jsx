import { useState, useEffect } from "react";

export default function UserAvatar({ uid }) {
  const [user, setUser] = useState({});

  useEffect(() => {
    async function getUser() {
      // UDSKIFT [dit-projekt-navn] med dit faktiske Firebase projekt navn!
      const url = `https://[dit-projekt-navn]-default-rtdb.firebaseio.com/users/${uid}.json`;
      const response = await fetch(url);
      const data = await response.json();
      console.log("User data:", data);
      setUser(data);
    }
    getUser();
  }, [uid]); // KRITISK: uid i dependency array!

  return (
    <div>
      <h1>Userinfo kommer her! (uid: {uid})</h1>
    </div>
  );
}
