import { useParams } from "react-router-dom";
import { useState } from "react";

function Detail() {
  let { id } = useParams();

  let [user, setUser] = useState();

  async function getUser(id) {
    try {
      let res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

      if (!res.ok) {
        throw new Error("id bilan olib kelishda muammo bo'ldi");
      }

      let data = await res.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  }
  getUser(id);
  return <div></div>;
}

export default Detail;
