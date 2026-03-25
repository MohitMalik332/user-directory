import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getUserById } from "../services/api";


function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUserById(id)
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!user) return <p>Loading...</p>

  return (
    <div className="container">
      <div className="detail-card">
        <h2>{user.name}</h2>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Company:</b> {user.company.name}</p>
        <p><b>Website:</b> {user.website}</p>
      </div>
    </div>
  )
}

export default UserDetails;