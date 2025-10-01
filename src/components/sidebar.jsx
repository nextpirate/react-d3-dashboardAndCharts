import { Link } from "react-router-dom";

export default function Sidebar() {
  const sidebarListItemStyle = {
    width: '13em',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    display: 'block'
  };
  return (
    <aside className="sidebar">
      <nav>
        <ul className="sidebar_list">
          <li><Link to="/bar" style={sidebarListItemStyle}>📊 Bar Chart</Link></li>
          <li><Link to="/line" style={sidebarListItemStyle}>📈 Line Chart</Link></li>
          <li><Link to="/line1" style={sidebarListItemStyle}>📈 Second dynamic Line Chart</Link></li>
          <li><Link to="/line2" style={sidebarListItemStyle}>📈Line Chart overall</Link></li>
          <li><Link to="/pie" style={sidebarListItemStyle}>🥧 Pie Chart</Link></li>
        </ul>
      </nav>
    </aside>
  );
}
