import { useDashboard } from '../context/DashboardContext';
import './RoleToggle.css';

export function RoleToggle() {
  const { userRole, setUserRole } = useDashboard();

  return (
    <div className="role-toggle">
      <label htmlFor="role-select" className="role-label">
        Role:
      </label>
      <select
        id="role-select"
        value={userRole}
        onChange={(e) => setUserRole(e.target.value as 'viewer' | 'admin')}
        className="role-select"
      >
        <option value="viewer">👁️ Viewer</option>
        <option value="admin">⚙️ Admin</option>
      </select>
      <span className={`role-badge ${userRole}`}>
        {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
      </span>
    </div>
  );
}
