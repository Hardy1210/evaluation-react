export default function CardUser({ email, firstName, createdAdt }) {
  return (
    <div className="card__user">
      <h3 className="name">{firstName}</h3>
      <p>{email}</p>
      <p>Created : {createdAdt}</p>
    </div>
  );
}
