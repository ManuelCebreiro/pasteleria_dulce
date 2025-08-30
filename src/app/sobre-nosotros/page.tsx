'use client';

import Button from "@/components/atoms/Button";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Metadata se maneja mediante useEffect para client components

export default function SobreNosotrosPage() {
  const router = useRouter();

  useEffect(() => {
    document.title = "Sobre Nosotros - Pastelería Dulce | Nuestra Historia";
  }, []);

  const navigateToContact = () => {
    router.push('/contacto');
  };
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-h1 mb-6">
              Sobre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600">
                Nosotros
              </span>
            </h1>
            <p className="text-subtitle mb-8 max-w-2xl mx-auto">
              Una historia de pasión, tradición familiar y el amor por crear los
              mejores pasteles artesanales.
            </p>
          </div>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-body">
                <p>
                  Pastelería Dulce nació hace más de 10 años como un sueño
                  familiar. Todo comenzó en la cocina de casa, donde nuestra
                  fundadora María Elena experimentaba con recetas tradicionales,
                  añadiendo su toque personal y mucho amor a cada creación.
                </p>
                <p>
                  Lo que empezó como pasteles para familiares y amigos, pronto
                  se convirtió en una pasión que no podíamos guardar solo para
                  nosotros. La demanda creció, y con ella, nuestro compromiso de
                  mantener la calidad artesanal que nos caracteriza.
                </p>
                <p>
                  Hoy, seguimos siendo una empresa familiar que se enorgullece
                  de crear cada pastel con los mejores ingredientes y la misma
                  dedicación del primer día.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"
                alt="Nuestra cocina artesanal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Valores */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 mb-4">Nuestros Valores</h2>
            <p className="text-subtitle max-w-2xl mx-auto">
              Los principios que guían cada día nuestro trabajo
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-pink-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-h3 mb-2">Pasión</h3>
              <p className="text-body text-gray-600">
                Cada pastel es creado con amor y dedicación, poniendo el corazón
                en cada detalle.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-h3 mb-2">Calidad</h3>
              <p className="text-body text-gray-600">
                Utilizamos solo los mejores ingredientes y técnicas artesanales
                para garantizar la excelencia.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-h3 mb-2">Familia</h3>
              <p className="text-body text-gray-600">
                Somos una empresa familiar que trata a cada cliente como parte
                de nuestra familia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestro Equipo */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 mb-4">Nuestro Equipo</h2>
            <p className="text-subtitle max-w-2xl mx-auto">
              Las personas apasionadas que hacen posible cada dulce creación
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
                  alt="María Elena - Fundadora"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-h3 mb-1">María Elena</h3>
              <p className="text-body text-pink-600 mb-2">
                Fundadora y Chef Pastelera
              </p>
              <p className="text-body text-gray-600 text-sm">
                Con más de 15 años de experiencia, María Elena es el corazón
                creativo de Pastelería Dulce.
              </p>
            </div>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
                  alt="Carlos - Chef Repostero"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-h3 mb-1">Carlos</h3>
              <p className="text-body text-pink-600 mb-2">Chef Repostero</p>
              <p className="text-body text-gray-600 text-sm">
                Especialista en técnicas francesas y decoración artística de
                pasteles.
              </p>
            </div>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
                  alt="Ana - Gerente de Atención al Cliente"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-h3 mb-1">Ana</h3>
              <p className="text-body text-pink-600 mb-2">
                Atención al Cliente
              </p>
              <p className="text-body text-gray-600 text-sm">
                Ana se encarga de que cada cliente tenga una experiencia
                excepcional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-pink-100 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h2 mb-6">¿Quieres conocernos mejor?</h2>
          <p className="text-body mb-8 max-w-2xl mx-auto">
            Visita nuestro local y descubre el proceso de elaboración de
            nuestros productos. ¡Te esperamos con los brazos abiertos!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Visitar Nuestro Local
            </Button>
            <Button variant="outline" size="lg" className="px-8" onClick={navigateToContact}>
              Contactar
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
