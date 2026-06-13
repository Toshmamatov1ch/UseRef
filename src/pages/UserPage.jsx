import React, { use, useEffect } from "react";
import { useState } from "react";
import UserCard from "../components/UserCard";
import Navbar from "../components/Navbar";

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
    <div>
      <div className="grid grid-cols-5 gap-5 py-20 px-10">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UserPage;
