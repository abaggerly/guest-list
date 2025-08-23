export default function GuestInfo({ guest, setGuest }) {
  if (!guest) return <p className="text-center"><b>Select a guest to see more details.</b></p>;

  return (
    <section className="guestInfo">
      <div className="container text-center col-sm-3 mb-3 mb-sm-0">
      <div className ="card border border-darks">
      <h3>{guest.name}</h3>
      <p>{guest.email}</p>
      <p>{guest.phone}</p>
      <p className="bio">{guest.bio}</p>
      <p className="job">{guest.job}</p>

      <button onClick={() => setGuest(null)} className="btn btn-outline-primary">Back</button>
      </div>
      </div>
    </section>
  );
}