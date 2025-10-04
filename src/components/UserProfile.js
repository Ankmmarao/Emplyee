import React from 'react';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          {currentUser.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="profile-info">
          <h3>{currentUser.name}</h3>
          <p className="profile-role">{currentUser.role}</p>
          <p className="profile-department">{currentUser.department}</p>
        </div>
      </div>
      
      <div className="profile-details">
        <div className="detail-item">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{currentUser.email}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">User ID:</span>
          <span className="detail-value">{currentUser.id}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Status:</span>
          <span className="detail-value status-active">Active</span>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;