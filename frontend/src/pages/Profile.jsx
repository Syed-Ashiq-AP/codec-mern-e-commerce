import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      
      <div className="profile-card">
        <div className="profile-info">
          <h3>Personal Information</h3>
          <div className="info-row">
            <label>Name:</label>
            <span>{user?.name}</span>
          </div>
          <div className="info-row">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
          <div className="info-row">
            <label>Role:</label>
            <span className={`role-badge ${user?.role}`}>{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
