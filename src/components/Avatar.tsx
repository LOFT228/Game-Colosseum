import React from 'react';

interface AvatarProps {
  address: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ address, size = 'md' }: AvatarProps) {
  // Generate a simple gradient based on address
  const getGradient = (addr: string) => {
    const hash = addr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue = hash % 360;
    return `hsl(${hue}, 70%, 50%)`;
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const initials = address.slice(0, 2).toUpperCase();

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold text-white shadow-lg`}
      style={{
        background: `linear-gradient(135deg, ${getGradient(address)}, ${getGradient(address.split('').reverse().join(''))})`,
      }}
      title={address}
    >
      {initials}
    </div>
  );
}







