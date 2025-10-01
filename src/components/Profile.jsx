import { useLocation } from "react-router-dom";

function Profile() {
  let location = useLocation();
  let img = location.state?.img;

  let imgcss = {
    height: "10em",
    width: "10em",
    borderRadius: "50%",
    objectFit: "cover",
  };

  return (
    <header className="profile_header">
      <div
        className="profile-info"
        style={{ display: "flex", gap: "1em", alignItems: "center" }}
      >
        <img src={img} style={imgcss} alt="Wings" />
        <div>
          <h4>Shubham Patil</h4>
          <label>Job:</label> <span>Angular/React Developer</span>
          <br />
          <label>Location:</label> <span>Hyderabad, India</span>
          <br />
          <label>Email:</label> <span>patilshubham693@gmail.com</span>
          <br />
          <label>Phone:</label> <span>7709975600</span>
          <br />
        </div>
      </div>
    </header>
  );
}

export default Profile;
