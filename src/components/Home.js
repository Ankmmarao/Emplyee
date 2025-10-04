import React, { useState } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import EmployeeUpdate from "./EmployeeUpdate";
import Attendance from "./Attendance";
import Chat from "./Chat";
import TeamCalendar from "./TeamCalendar";
import TaskManagement from "./TaskManagement";
import CandidateForm from "./CandidateForm";
import JobManagement from "./JobManagement";
import InterviewScheduler from "./InterviewScheduler";
import CandidateApplications from "./CandidateApplications";
import './Home.css'
const Home = ({ currentEmployee }) => {
  const [view, setView] = useState("list"); 
  const [refreshKey, setRefreshKey] = useState(0);
  const [emailId, setEmailId] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggle = (section) => {
    setView(section);
    setEmailId("");
    setMobileMenuOpen(false);
  };

  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

  const menuSections = [
    {
      title: "Employee Management",
      items: [
        { key: "list", icon: "👥", label: "View Employees" },
        { key: "form", icon: "➕", label: "Add Employee" },
        { key: "edit", icon: "✏️", label: "Update Employee" },
        { key: "attendance", icon: "🕒", label: "Attendance" },
      ]
    },
    {
      title: "Team Collaboration",
      items: [
        { key: "chat", icon: "💬", label: "Team Chat" },
        { key: "calendar", icon: "📅", label: "Team Calendar" },
        { key: "tasks", icon: "✅", label: "Task Management" },
      ]
    },
    {
      title: "Recruitment",
      items: [
        { key: "candidate", icon: "👤", label: "Add Candidate" },
        { key: "job", icon: "📌", label: "Job Management" },
        { key: "interview", icon: "🎯", label: "Interview Scheduler" },
        { key: "applications", icon: "📄", label: "Applications" },
      ]
    }
  ];

  const getCurrentViewTitle = () => {
    for (const section of menuSections) {
      const item = section.items.find(item => item.key === view);
      if (item) return item;
    }
    return { icon: "🏢", label: "Dashboard" };
  };

  return (
    <div className="ems-container">
      {/* Header */}
      <header className="ems-header">
        <div className="header-content">
          <div className="header-left">
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>
            <h1 className="header-title">
              <span className="header-icon">🏢</span>
              Employee Management System
            </h1>
          </div>
          
          <div className="header-actions">
            <button 
              className="collapse-btn"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? "➡️" : "⬅️"}
            </button>
            
            {currentEmployee && (
              <div className="user-info">
                <span className="user-avatar">👤</span>
                <span className="user-name">{currentEmployee.name || "Admin User"}</span>
                <span className="user-role">{currentEmployee.role || "Administrator"}</span>
              </div>
            )}
            
            <button className="refresh-header-btn" onClick={handleRefresh}>
              🔄
            </button>
          </div>
        </div>
      </header>

      <div className="ems-main">
        {/* Sidebar Navigation */}
        <aside className={`ems-sidebar ${sidebarCollapsed ? "collapsed" : ""} ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <div className="sidebar-header">
            {!sidebarCollapsed && (
              <h3 className="sidebar-title">Navigation Menu</h3>
            )}
            <button 
              className="close-mobile-menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className="sidebar-nav">
            {menuSections.map((section, index) => (
              <div key={index} className="nav-section">
                {!sidebarCollapsed && section.title && (
                  <h4 className="section-title">{section.title}</h4>
                )}
                {section.items.map((item) => (
                  <button
                    key={item.key}
                    className={`sidebar-btn ${view === item.key ? "active" : ""}`}
                    onClick={() => handleToggle(item.key)}
                    title={sidebarCollapsed ? item.label : ""}
                  >
                    <span className="btn-icon">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <span className="btn-label">{item.label}</span>
                    )}
                    {view === item.key && (
                      <span className="active-indicator"></span>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          
          {/* Sidebar Footer */}
          {!sidebarCollapsed && (
            <div className="sidebar-footer">
              <div className="system-stats">
                <div className="stat-item">
                  <span className="stat-value">24/7</span>
                  <span className="stat-label">Uptime</span>
                </div>
                <div className="system-status">
                  <div className="status-indicator"></div>
                  <span>System Online</span>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <div 
            className="mobile-overlay"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
        )}

        {/* Main Content Area */}
        <main className="ems-content">
          <div className="content-header">
            <div className="content-title-section">
              <h2 className="content-title">
                <span className="title-icon">{getCurrentViewTitle().icon}</span>
                {getCurrentViewTitle().label}
              </h2>
              <div className="breadcrumb">
                <span>Home</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{getCurrentViewTitle().label}</span>
              </div>
            </div>
            
            <div className="content-actions">
              <button 
                className="refresh-btn"
                onClick={handleRefresh}
                title="Refresh data"
              >
                <span className="refresh-icon">🔄</span>
                Refresh Data
              </button>
              
              <div className="view-stats">
                <span className="stat-badge">
                  <span className="stat-dot"></span>
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="content-body">
            {/* Employee Management Views */}
            {view === "form" && <EmployeeForm refresh={handleRefresh} />}
            {view === "list" && <EmployeeList refreshKey={refreshKey} />}
            {view === "edit" && (
              <div className="update-section">
                <div className="section-header">
                  <h3>Update Employee Information</h3>
                  <p>Enter the employee's email address to update their details</p>
                </div>
                <div className="input-group">
                  <label className="input-label">Employee Email ID</label>
                  <div className="input-with-button">
                    <input
                      className="email-input"
                      placeholder="employee@company.com"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                    />
                    {emailId && (
                      <button 
                        className="clear-btn"
                        onClick={() => setEmailId("")}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
                {emailId ? (
                  <EmployeeUpdate
                    email={emailId}
                    refresh={handleRefresh}
                    onCancel={() => setEmailId("")}
                  />
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <h4>Find Employee</h4>
                    <p>Enter an employee email address to update their details</p>
                  </div>
                )}
              </div>
            )}
            {view === "attendance" && <Attendance />}

            {/* Team Collaboration Views */}
            {view === "chat" && <Chat employee={currentEmployee} />}
            {view === "calendar" && <TeamCalendar />}
            {view === "tasks" && <TaskManagement />}

            {/* Recruitment Views */}
            {view === "candidate" && <CandidateForm refresh={handleRefresh} />}
            {view === "job" && <JobManagement refresh={handleRefresh} />}
            {view === "interview" && <InterviewScheduler />}
            {view === "applications" && <CandidateApplications refresh={refreshKey} />}

            {/* Default Dashboard View */}
            {!view && (
              <div className="dashboard-view">
                <div className="welcome-section">
                  <h2>Welcome to Employee Management System</h2>
                  <p>Select a module from the sidebar to get started</p>
                </div>
                <div className="dashboard-grid">
                  <div className="dashboard-card">
                    <div className="card-icon">👥</div>
                    <h3>Employee Management</h3>
                    <p>Manage employee records, profiles, and information</p>
                  </div>
                  <div className="dashboard-card">
                    <div className="card-icon">💬</div>
                    <h3>Team Collaboration</h3>
                    <p>Chat, calendar, and task management features</p>
                  </div>
                  <div className="dashboard-card">
                    <div className="card-icon">📌</div>
                    <h3>Recruitment</h3>
                    <p>Job postings, candidate tracking, and interviews</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="content-footer">
            <div className="footer-content">
              <span>Employee Management System v2.0</span>
              <span>© 2024 All rights reserved</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Home;