import React from 'react';
import { Mail, Shield, Activity, MoreVertical } from 'lucide-react';
import {
  USERS_DARK,
  USERS_LIGHT,
} from '../../theme/sectionThemes';
import { getSubBadgeStyle, getStatusStyle, getUsageColor } from '../../utils/userData';

export default function UsersTable({ users }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px]">
        <thead>
          <tr className="border-b border-[#e8eaf2] bg-[#f8f9fc] dark:border-dark-border dark:bg-dark-bg">
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">User</th>
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">Subscription</th>
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">Usage</th>
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">Status</th>
            <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">Last Active</th>
            <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted sm:px-5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr 
              key={user.id} 
              className={`border-b border-[#e8eaf2] transition hover:bg-[#f5f7ff] dark:border-dark-border dark:hover:bg-dark-border ${
                index === users.length - 1 ? 'border-b-0' : ''
              }`}
            >
              <td className="px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white"
                    style={{ backgroundColor: index % 2 === 0 ? USERS_DARK : USERS_LIGHT }}
                  >
                    {user.avatar}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{user.name}</p>
                    <p className="flex items-center gap-1 text-[11px] text-[#8a8fa8] dark:text-dark-muted">
                      <Mail size={10} />
                      {user.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 sm:px-5">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold" style={getSubBadgeStyle(user.sub)}>
                  <Shield size={10} />
                  {user.sub}
                </span>
              </td>
              <td className="px-4 py-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#f1f3f8] dark:bg-dark-border">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${user.usage}%`, background: getUsageColor(user.usage) }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#1a1d23] dark:text-dark-text">{user.usage}%</span>
                </div>
              </td>
              <td className="px-4 py-4 sm:px-5">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold" style={getStatusStyle(user.status)}>
                  <Activity size={10} />
                  {user.status}
                </span>
              </td>
              <td className="px-4 py-4 sm:px-5">
                <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">{user.lastActive}</span>
              </td>
              <td className="px-4 py-4 text-right sm:px-5">
                <button className="rounded-lg p-1.5 text-[#8a8fa8] dark:text-dark-muted transition hover:bg-[#f1f3f8] dark:hover:bg-dark-border">
                  <MoreVertical size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
