export default function SelectUser({ users, usersId, onChangeUser }) {
  return (
    <div className="select">
      <label htmlFor="filter-user">User</label>
      <select
        id="filter-user"
        value={usersId}
        onChange={(e) => {
          onChangeUser(e.target.value);
        }}
      >
        <option value="">Choisir utilisateur</option>
        {users.map((u) => (
          <option key={u.id} value={u.id} className="option">
            {u.firstName}
          </option>
        ))}
      </select>
    </div>
  );
}
