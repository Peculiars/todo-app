import Image from "next/image";
import { AvatarProps } from "../../../lib/types";
import user1 from '@/../public/Image (3).svg';

export function Avatar({ src, alt = 'Avatar', size = 'sm' }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full`}
    >
      {src ? (
        <Image src={src || user1} alt={alt} width={100} height={100} className="w-full border border-white h-full rounded-full object-cover" />
      ) : (
        <span>{alt.charAt(0).toUpperCase()}</span>
      )}
    </div>
  );
}