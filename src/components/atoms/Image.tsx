import React from 'react';
import NextImage, { ImageProps as NextImageProps } from 'next/image';
import { clsx } from 'clsx';

export interface ImageProps extends Omit<NextImageProps, 'className'> {
  className?: string;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

const Image: React.FC<ImageProps> = ({
  className,
  rounded = 'md',
  shadow = 'sm',
  alt,
  ...props
}) => {
  const roundedStyles = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full'
  };

  const shadowStyles = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg'
  };

  return (
    <NextImage
      className={clsx(
        'object-cover',
        roundedStyles[rounded],
        shadowStyles[shadow],
        className
      )}
      alt={alt}
      {...props}
    />
  );
};

export default Image;