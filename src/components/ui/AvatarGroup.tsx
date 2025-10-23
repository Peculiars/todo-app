import user1 from '@/../public/Image (3).svg';
import { AvatarGroupProps } from '../../../lib/types';
import { Avatar } from './Avatar';

export function AvatarGroup({ avatars, max = 3 }: AvatarGroupProps) {
  const displayAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex -space-x-2">
      {displayAvatars.map((avatar, index) => (
        <Avatar 
          key={index} 
          src={avatar || user1} 
          alt={`User ${index + 1}`} 
          size="sm" 
        />
      ))}
      {remaining > 0 && (
        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600 border-2 border-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}
