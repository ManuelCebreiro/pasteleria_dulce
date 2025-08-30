"use client";

import Button from "@/components/atoms/Button";
import ProductModal from "@/components/molecules/ProductModal";
import ProductGrid, { Product } from "@/components/organisms/ProductGrid";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Metadata se maneja en el layout o mediante useEffect para client components

// Datos completos de productos
const allProducts: Product[] = [
  {
    id: "1",
    title: "Tarta de Chocolate Premium",
    description:
      "Deliciosa tarta de chocolate belga con ganache y fresas frescas",
    price: "$25.99",
    imageSrc:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "Cupcakes Variados",
    description:
      "Set de 6 cupcakes con diferentes sabores y decoraciones artesanales",
    price: "$18.99",
    imageSrc:
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&h=300&fit=crop",
  },
  {
    id: "3",
    title: "Cheesecake de Frutos Rojos",
    description:
      "Cremoso cheesecake de Nueva York con compota de frutos rojos frescos",
    price: "$22.99",
    imageSrc:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
  },
  {
    id: "4",
    title: "Tarta de Limón",
    description:
      "Refrescante tarta de limón con merengue italiano y ralladura cítrica",
    price: "$24.99",
    imageSrc:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
  },
  {
    id: "5",
    title: "Brownies Premium",
    description:
      "Brownies de chocolate belga con nueces pecanas y caramelo salado",
    price: "$16.99",
    imageSrc:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
  },
  {
    id: "6",
    title: "Macarons Franceses",
    description: "Delicados macarons parisinos en variedad de sabores gourmet",
    price: "$28.99",
    imageSrc:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=300&fit=crop",
  },
  {
    id: "7",
    title: "Tarta Red Velvet",
    description:
      "Clásica tarta red velvet con frosting de queso crema y decoración elegante",
    price: "$26.99",
    imageSrc:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=300&fit=crop",
  },
  {
    id: "8",
    title: "Eclairs de Vainilla",
    description:
      "Eclairs franceses rellenos de crema pastelera de vainilla de Madagascar",
    price: "$19.99",
    imageSrc:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
  },
  {
    id: "9",
    title: "Tarta de Frutas Tropicales",
    description:
      "Tarta con crema pastelera y frutas tropicales frescas de temporada",
    price: "$23.99",
    imageSrc:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
  },
  {
    id: "10",
    title: "Tiramisu Artesanal",
    description: "Auténtico tiramisu italiano con café espresso y mascarpone",
    price: "$21.99",
    imageSrc:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
  },
  {
    id: "11",
    title: "Croissants de Almendra",
    description:
      "Croissants franceses rellenos de crema de almendra y almendras laminadas",
    price: "$14.99",
    imageSrc:
      "https://images.unsplash.com/photo-1555507036-ab794f4afe5e?w=400&h=300&fit=crop",
  },
  {
    id: "12",
    title: "Tarta de Manzana Clásica",
    description:
      "Tradicional tarta de manzana con canela y masa quebrada casera",
    price: "$20.99",
    imageSrc:
      "https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=400&h=300&fit=crop",
  },
];

export default function ProductosPage() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.title =
      "Productos - Pastelería Dulce | Pasteles y Postres Artesanales";
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const navigateToContact = () => {
    router.push("/contacto");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-h1 mb-6">
              Nuestros{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600">
                Productos
              </span>
            </h1>
            <p className="text-subtitle mb-8 max-w-2xl mx-auto">
              Descubre nuestra amplia selección de pasteles, postres y dulces
              artesanales, elaborados con los mejores ingredientes y mucho
              cariño.
            </p>
          </div>
        </div>
      </section>

      {/* Filtros */}
      {/* <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="outline" size="sm">
              Todos
            </Button>
            <Button variant="ghost" size="sm">
              Tartas
            </Button>
            <Button variant="ghost" size="sm">
              Cupcakes
            </Button>
            <Button variant="ghost" size="sm">
              Postres
            </Button>
            <Button variant="ghost" size="sm">
              Macarons
            </Button>
            <Button variant="ghost" size="sm">
              Especiales
            </Button>
          </div>
        </div>
      </section> */}

      {/* Grid de Productos */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGrid
            products={allProducts}
            onProductClick={handleProductClick}
          />
        </div>
      </section>

      {/* Sección de Pedidos Personalizados */}
      <section className="bg-gradient-to-r from-pink-100 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-h2 mb-6">¿Buscas algo especial?</h2>
            <p className="text-body mb-8 max-w-2xl mx-auto">
              Creamos pasteles personalizados para tus ocasiones especiales.
              Cumpleaños, bodas, aniversarios y más. ¡Cuéntanos tu idea y la
              haremos realidad!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8" onClick={navigateToContact}>
                Solicitar Pedido Personalizado
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Ver Galería de Trabajos
              </Button>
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
    </div>
  );
}
