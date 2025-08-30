"use client";

import Card from "@/components/molecules/Card";
import React from "react";
// Removed Typography import - using Tailwind classes directly
import { clsx } from "clsx";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  className?: string;
  columns?: 2 | 3 | 4;
  onProductClick?: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  subtitle,
  className,
  columns = 3,
  onProductClick,
}) => {
  const gridStyles = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className={clsx("pb-12", className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && <h2 className="text-h2 mb-4">{title}</h2>}
            {subtitle && (
              <p className="text-subtitle max-w-2xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}

        {/* Products Grid */}
        <div className={clsx("grid gap-8", gridStyles[columns])}>
          {products.map((product) => (
            <Card
              key={product.id}
              title={product.title}
              description={product.description}
              imageSrc={product.imageSrc}
              imageAlt={product.imageAlt || product.title}
              price={product.price}
              buttonText="Ver Detalles"
              variant={product.featured ? "featured" : "default"}
              onButtonClick={() => onProductClick?.(product)}
              className="h-full"
            />
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h4 className="text-h4 mb-2 text-gray-500">
              No hay productos disponibles
            </h4>
            <p className="text-body text-gray-400">
              Pronto tendremos deliciosos productos para ti.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
