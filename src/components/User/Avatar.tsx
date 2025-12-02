import { getInitials, generateAvatarColor } from '../../utils/imageUtils';

interface AvatarProps {
  avatarUrl?: string | null;
  email: string;
  displayName?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showBorder?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-20 h-20 text-2xl'
};

export const Avatar = ({
  avatarUrl,
  email,
  displayName,
  size = 'md',
  className = '',
  showBorder = true
}: AvatarProps) => {
  const initials = getInitials(email, displayName);
  const bgColor = generateAvatarColor(email);

  if (avatarUrl) {
    return (
      <div
        className={`${sizeClasses[size]} rounded-full overflow-hidden ${
          showBorder ? 'ring-2 ring-slate-700' : ''
        } ${className}`}
      >
        <img
          src={avatarUrl}
          alt={displayName || email}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement!.innerHTML = `
              <div class="w-full h-full flex items-center justify-center text-white font-semibold" style="background: ${bgColor}">
                ${initials}
              </div>
            `;
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-semibold ${
        showBorder ? 'ring-2 ring-slate-700' : ''
      } ${className}`}
      style={{ background: bgColor }}
    >
      {initials}
    </div>
  );
};
