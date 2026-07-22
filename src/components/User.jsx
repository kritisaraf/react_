function User({ id, name, username }) {
  return (
    <div
      style={{
        border: "2px solid black",
        color: "#800020",
        padding: "10px",
        margin: "10px",
      }}
    >
      <div>{name}</div>
      <div>{username}</div>
      <div>{id}</div>
    </div>
  );
}

export default User;