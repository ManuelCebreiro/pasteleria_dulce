'use client';

import Image from "@/components/atoms/Image";
import { clsx } from "clsx";
import React from "react";
import Button from "../atoms/Button";

export interface CardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  price?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
  variant?: "default" | "featured";
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  imageSrc,
  imageAlt,
  price,
  buttonText,
  onButtonClick,
  className,
  variant = "default",
}) => {
  const cardStyles = {
    default:
      "bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300",
    featured:
      "bg-gradient-to-br from-pink-50 to-amber-50 border-2 border-pink-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",
  };

  return (
    <div
      className={clsx(
        "rounded-lg overflow-hidden flex flex-col h-full",
        cardStyles[variant],
        className
      )}
    >
      {imageSrc && (
        <div className="relative h-48 w-full flex-shrink-0">
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            className="object-cover"
            rounded="none"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-h4 mb-2">{title}</h4>

        {description && (
          <p className="text-body mb-4 text-gray-600 flex-grow">{description}</p>
        )}

        <div className="flex items-center justify-between mt-auto">
          {price && (
            <h5 className="text-lg font-bold text-pink-600">{price}</h5>
          )}

          {buttonText && onButtonClick && (
            <Button
              variant={variant === "featured" ? "primary" : "outline"}
              size="sm"
              onClick={onButtonClick}
            >
              {buttonText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
