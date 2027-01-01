import { useState } from 'react';

function UserAvatar({ user, size = 'sm', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'SS';

  const sizeClasses =
    size === 'md' ? 'w-9 h-9 text-sm' : 'w-8 h-8 text-xs';

  if (user?.avatarUrl && !imgFailed) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.name || 'Account avatar'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClasses} rounded-full object-cover border border-slate-200 flex-shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={user?.name || 'Account'}
      className={`${sizeClasses} bg-[#CFEAE0] text-[#2F4A63] rounded-full flex items-center justify-center font-semibold flex-shrink-0 ${className}`}
    >
      {initials}
    </div>
  );
}

export default UserAvatar;
