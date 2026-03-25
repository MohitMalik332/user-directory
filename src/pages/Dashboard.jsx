import { useEffect } from "react";
import { useState } from "react";
import { getUsers } from "../services/api";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";


function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, [])

  return (
    <div className="container">
      <h2>User Directory</h2>
      <SearchBar setSearch={setSearch}/>
      <UserTable users={users} search={search}/>
    </div>
  )
}

export default Dashboard;