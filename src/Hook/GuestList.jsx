export default function GuestList({ guests, setGuest }) {
  return (
    <div className="container border border-dark">
      <h1 className="text-center">Guest List</h1>
      <table className="container text-center table table-striped-columns table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr
              key={guest.id}
              onClick={() => setGuest(guest)}
              style={{ cursor: "pointer" }}
            >
              <td>{guest.name}</td>
              <td>{guest.email}</td>
              <td>{guest.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
  );
}