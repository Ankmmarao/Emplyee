import React from 'react';
import { useAuth } from '../context/AuthContext';

// Component to conditionally render based on permissions
export const RequirePermission = ({ permission, children, fallback = null }) => {
  const { hasPermission } = useAuth();
  
  if (!hasPermission(permission)) {
    return fallback;
  }
  
  return children;
};

// Component to require any of the given permissions
export const RequireAnyPermission = ({ permissions, children, fallback = null }) => {
  const { hasAnyPermission } = useAuth();
  
  if (!hasAnyPermission(permissions)) {
    return fallback;
  }
  
  return children;
};

// Component to require all of the given permissions
export const RequireAllPermissions = ({ permissions, children, fallback = null }) => {
  const { hasAllPermissions } = useAuth();
  
  if (!hasAllPermissions(permissions)) {
    return fallback;
  }
  
  return children;
};

// Component to check module access
export const RequireModuleAccess = ({ module, children, fallback = null }) => {
  const { canAccessModule } = useAuth();
  
  if (!canAccessModule(module)) {
    return fallback;
  }
  
  return children;
};

// Protected route component
export const ProtectedRoute = ({ children, requiredPermission = null, requiredPermissions = [] }) => {
  const { currentUser, hasPermission, hasAnyPermission } = useAuth();
  
  if (!currentUser) {
    return (
      <div className="access-denied-page">
        <div className="access-denied-container">
          <h1>🔒 Access Required</h1>
          <p>Please log in to access this page.</p>
        </div>
      </div>
    );
  }
  
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return (
      <div className="access-denied-page">
        <div className="access-denied-container">
          <h1>🚫 Access Denied</h1>
          <p>You don't have permission to access this page.</p>
          <p className="user-role">Your role: {currentUser.role}</p>
        </div>
      </div>
    );
  }
  
  if (requiredPermissions.length > 0 && !hasAnyPermission(requiredPermissions)) {
    return (
      <div className="access-denied-page">
        <div className="access-denied-container">
          <h1>🚫 Access Denied</h1>
          <p>You don't have the required permissions to access this page.</p>
          <p className="user-role">Your role: {currentUser.role}</p>
        </div>
      </div>
    );
  }
  
  return children;
};