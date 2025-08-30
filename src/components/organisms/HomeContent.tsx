"use client";

import Button from "@/components/atoms/Button";
import ProductModal from "@/components/molecules/ProductModal";
import ProductGrid, { Product } from "@/components/organisms/ProductGrid";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Datos de ejemplo para los productos destacados
const featuredProducts: Product[] = [
  {
    id: "1",
    title: "Tarta de Chocolate",
    description: "Deliciosa tarta de chocolate con ganache y fresas frescas",
    price: "$25.99",
    imageSrc:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "Cupcakes Variados",
    description: "Set de 6 cupcakes con diferentes sabores y decoraciones",
    price: "$18.99",
    imageSrc:
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&h=300&fit=crop",
  },
  {
    id: "3",
    title: "Cheesecake de Frutos Rojos",
    description: "Cremoso cheesecake con compota de frutos rojos",
    price: "$22.99",
    imageSrc:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
  },
];

export default function HomeContent() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const navigateToProducts = () => {
    router.push("/productos");
  };

  const navigateToContact = () => {
    router.push("/contacto");
  };

  const navigateToAbout = () => {
    router.push("/sobre-nosotros");
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-h1 mb-6">
              Bienvenidos a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600">
                Pastelería Dulce
              </span>
            </h1>
            <p className="text-subtitle mb-8 max-w-2xl mx-auto">
              Creamos los pasteles más deliciosos con ingredientes frescos y
              mucho amor. Cada bocado es una experiencia única que endulza tus
              momentos especiales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8" onClick={navigateToProducts}>
                Ver Productos
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8"
                onClick={navigateToContact}
              >
                Contactar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <ProductGrid
        products={featuredProducts}
        title="Nuestros Productos Destacados"
        subtitle="Descubre nuestra selección de pasteles y postres más populares, hechos con los mejores ingredientes"
        onProductClick={handleProductClick}
      />

      {/* Sección Sobre Nosotros */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 mb-6">Nuestra Pasión por la Repostería</h2>
              <p className="text-body mb-6">
                En Pastelería Dulce, cada pastel cuenta una historia. Desde
                2010, nos hemos dedicado a crear momentos dulces e inolvidables
                para nuestros clientes, utilizando recetas tradicionales y
                técnicas artesanales.
              </p>
              <p className="text-body mb-8">
                Nuestros ingredientes son cuidadosamente seleccionados: harina
                de primera calidad, mantequilla fresca, huevos de granja y
                frutas de temporada. Todo esto se combina con nuestra
                experiencia y dedicación para ofrecerte los mejores sabores.
              </p>
              <Button variant="outline" onClick={navigateToAbout}>
                Conoce Más Sobre Nosotros
              </Button>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-pink-100 to-amber-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-amber-400 rounded-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <h4 className="text-h4 text-gray-600">
                  +10 años de experiencia
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Detalles del Producto */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
