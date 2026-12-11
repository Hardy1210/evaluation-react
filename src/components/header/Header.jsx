import { NavLink } from "react-router-dom";
import "./Header.css";
import ProgressPercent from "../progress_percent/ProgressPercent";
import SelectUser from "../select_user/SelectUser";
import CardUser from "../card_user/CardUser";

export default function Header({ users, usersId, userActuel, onChangeUser }) {
  return (
    <header className="header">
      <div className="header__containerr">
        <div className="header__container">
          <h1 className="logo">E coda</h1>
          <nav role="navigation-principal" className="nav__container">
            <li>
              <NavLink to="/" className="li">
                Tableau de bord
              </NavLink>
            </li>
            <li>
              <NavLink to="/defis">Defis</NavLink>
            </li>
            <li>
              <NavLink to="/badges">Badges</NavLink>
            </li>
          </nav>
          <div>
            <SelectUser
              users={users}
              usersId={usersId}
              onChangeUser={onChangeUser}
            />

            {userActuel && <CardUser {...userActuel} />}
          </div>
        </div>

        <ProgressPercent />
      </div>
    </header>
  );
}
