'use client';

import React from 'react';
import Image from '@/components/atoms/Image';
import Button from '@/components/atoms/Button';
import { Product } from '@/components/organisms/ProductGrid';
import { clsx } from 'clsx';

export interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  if (!isOpen || !product) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };



  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header del Modal */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-h3 text-gray-900">Detalles del Producto</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Cerrar modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Contenido del Modal */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Imagen del Producto */}
            <div className="relative h-64 md:h-80 w-full">
              <Image
                src={product.imageSrc}
                alt={product.imageAlt || product.title}
                fill
                className="object-cover rounded-lg"
              />
              {product.featured && (
                <div className="absolute top-3 left-3 bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Destacado
                </div>
              )}
            </div>

            {/* Información del Producto */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-h3 mb-3 text-gray-900">{product.title}</h3>
                <p className="text-body text-gray-600 mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                {/* Información adicional */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Ingredientes frescos y naturales
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Elaborado artesanalmente
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Disponible para entrega inmediata
                  </div>
                </div>
              </div>

              {/* Precio */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-pink-600">{product.price}</span>
                  <span className="text-sm text-gray-500">Precio por unidad</span>
                </div>
              </div>
            </div>
          </div>

          {/* Información adicional */}
          <div className="mt-8 pt-6 border-t">
            <h4 className="text-h4 mb-3 text-gray-900">Información Adicional</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <strong>Tiempo de preparación:</strong> 24-48 horas
              </div>
              <div>
                <strong>Conservación:</strong> Refrigerado hasta 5 días
              </div>
              <div>
                <strong>Alérgenos:</strong> Gluten, huevos, lácteos
              </div>
              <div>
                <strong>Porciones:</strong> 6-8 personas
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;