import { NavLink } from 'react-router-dom';
import './SubNavbar.css';

const menuItems = [
  { label: 'Dining', to: '/category/dining' },
  { label: 'Furniture', to: '/category/furniture' },
  { label: 'Other', to: '/category/other' },
];

function SubNavbar() {
  return (
    <div className="subnavbar-wrap">
      <nav className="subnavbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? 'subnavbar__link subnavbar__link--active' : 'subnavbar__link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default SubNavbar;
