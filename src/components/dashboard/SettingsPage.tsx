/** @jsxImportSource preact */

export const SettingsPage = () => (
    <div className="settings-page">
        <div className="widget settings-section">
            <h3>Profile Information</h3>
            <div className="settings-form">
                <div className="input-group">
                    <input type="text" id="full-name" placeholder=" " value="Alex Doe" />
                    <label htmlFor="full-name">Full Name</label>
                </div>
                 <div className="input-group">
                    <input type="email" id="email-settings" placeholder=" " value="alex.doe@example.com" />
                    <label htmlFor="email-settings">Email Address</label>
                </div>
                <button className="btn-primary">Update Profile</button>
            </div>
        </div>
        <div className="widget settings-section">
            <h3>Change Password</h3>
             <div className="settings-form">
                <div className="input-group">
                    <input type="password" id="current-password" placeholder=" " />
                    <label htmlFor="current-password">Current Password</label>
                </div>
                 <div className="input-group">
                    <input type="password" id="new-password" placeholder=" " />
                    <label htmlFor="new-password">New Password</label>
                </div>
                <button className="btn-primary">Update Password</button>
            </div>
        </div>
        <div className="widget settings-section">
            <h3>Notification Settings</h3>
            <div className="notification-setting">
                <span>New Message Alerts</span>
                <label className="switch">
                    <input type="checkbox" checked />
                    <span className="slider round"></span>
                </label>
            </div>
            <div className="notification-setting">
                <span>Weekly Summary Email</span>
                <label className="switch">
                    <input type="checkbox" checked />
                    <span className="slider round"></span>
                </label>
            </div>
        </div>
    </div>
);
