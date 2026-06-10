import React, { use, useEffect } from "react";
import { useState } from "react";
import UserCard from "../components/UserCard";

function UserPage() {
  let [users, setUsers] = useState([]);
  console.log(users);

  useEffect(() => {
    async function getUser() {
      try {
        let response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!response.ok) {
          throw new Error("Hatolik");
        }
        let data = await response.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    }

    getUser();
  }, []);

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserPage;
