import { useState } from "react";
import { useNavigate } from "react-router-dom";


function UserTable({users, search}) {
  const navigate = useNavigate();
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredUsers = users.filter(
    (i) => 
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleSort = (sortBy) => {
  if (sortField === sortBy) {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  } else {
    setSortField(sortBy);
    setSortOrder("asc");
  }
};

const sortedUsers = [...filteredUsers].sort((a, b) => {
  let valA = sortField === "company" ? a.company.name : a.name;
  let valB = sortField === "company" ? b.company.name : b.name;

  return sortOrder === "asc"
    ? valA.localeCompare(valB)
    : valB.localeCompare(valA);
});


  return (
    <table>
      <thead>
        <tr>
          <th onClick={() => handleSort("name")}> Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th onClick={() => handleSort("company")}>Company</th>
        </tr>
      </thead>

      <tbody>
        {sortedUsers.map((user) => (
          <tr
            key={user.id}
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/user/${user.id}`)}
          >
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.company.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default UserTable;