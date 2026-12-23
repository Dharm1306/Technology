import React, { useState } from 'react';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { changeAdminPassword, updateAdminProfile } from '../../services/authService';
import { AUTH_TOKEN_KEY } from '../../utils/constants';

const Profile = () => {
  const { admin, refreshProfile } = useAuth();
  const [name, setName] = useState(admin?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    try {
      await updateAdminProfile({ name });
      await refreshProfile();
      setNotice('Profile updated successfully.');
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to update profile');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    try {
      const data = await changeAdminPassword({ currentPassword, newPassword });
      if (data?.token) {
        localStorage.setItem(AUTH_TOKEN_KEY, data.token);
      }
      setCurrentPassword('');
      setNewPassword('');
      setNotice('Password changed successfully.');
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to change password');
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary">
          Admin Profile
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Manage your account profile and security credentials.
        </p>
      </div>

      {notice ? (
        <div className="rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-4 py-2.5 text-xs text-accent-primary">
          {notice}
        </div>
      ) : null}
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleProfileUpdate} className="admin-card p-6 space-y-4">
        <h2 className="font-heading text-lg font-semibold">Profile Details</h2>
        <div>
          <label className="admin-label">Email</label>
          <input value={admin?.email || ''} disabled className="admin-input opacity-60" />
        </div>
        <div>
          <label className="admin-label">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="admin-input"
          />
        </div>
        <div>
          <label className="admin-label">Role</label>
          <input value={admin?.role || ''} disabled className="admin-input opacity-60 uppercase" />
        </div>
        <Button type="submit" size="sm">Update Profile</Button>
      </form>

      <form onSubmit={handlePasswordChange} className="admin-card p-6 space-y-4">
        <h2 className="font-heading text-lg font-semibold">Change Password</h2>
        <div>
          <label className="admin-label">Current Password</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="admin-input"
          />
        </div>
        <div>
          <label className="admin-label">New Password (min 8 characters)</label>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="admin-input"
          />
        </div>
        <Button type="submit" size="sm">Change Password</Button>
      </form>
    </div>
  );
};

export default Profile;
