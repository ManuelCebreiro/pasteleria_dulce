import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto - Pastelería Dulce | Pastelería Artesanal',
  description: 'Contáctanos para pedidos personalizados, eventos especiales o cualquier consulta. Estamos ubicados en el Centro Histórico de la Ciudad de México.',
  keywords: 'contacto, pedidos personalizados, pastelería, eventos especiales, Ciudad de México, pastelería dulce',
  openGraph: {
    title: 'Contacto - Pastelería Dulce',
    description: 'Contáctanos para pedidos personalizados y eventos especiales',
    type: 'website',
    locale: 'es_MX',
  },
};

export default function ContactoPage() {

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-h1 mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-amber-600">
                Contacto
              </span>
            </h1>
            <p className="text-subtitle mb-8 max-w-2xl mx-auto">
              ¿Tienes alguna pregunta o quieres hacer un pedido especial? 
              Estamos aquí para ayudarte a endulzar tus momentos más importantes.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-h2 mb-8">
            Información de Contacto
          </h2>
        </div>
        <div className="max-w-2xl mx-auto">
          <div>
            
            <div className="space-y-8">
              {/* Dirección */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-amber-400 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-h4 mb-2">
                    Dirección
                  </h4>
                  <p className="text-body text-gray-600">
                    Calle de los Dulces 123<br />
                    Centro Histórico<br />
                    Ciudad de México, CDMX 06000
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-amber-400 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-h4 mb-2">
                    Teléfono
                  </h4>
                  <p className="text-body text-gray-600">
                    +52 55 1234 5678<br />
                    WhatsApp: +52 55 8765 4321
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-amber-400 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-h4 mb-2">
                    Email
                  </h4>
                  <p className="text-body text-gray-600">
                    info@pasteleria-dulce.com<br />
                    pedidos@pasteleria-dulce.com
                  </p>
                </div>
              </div>

              {/* Horarios */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-amber-400 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-h4 mb-2">
                    Horarios de Atención
                  </h4>
                  <p className="text-body text-gray-600">
                    Lunes a Viernes: 8:00 AM - 8:00 PM<br />
                    Sábados: 9:00 AM - 9:00 PM<br />
                    Domingos: 10:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mapa o Sección Adicional */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h2 mb-6">
            Visítanos en Nuestra Pastelería
          </h2>
          <p className="text-body mb-8 max-w-2xl mx-auto">
            Te invitamos a conocer nuestro local, donde podrás ver de cerca el proceso 
            de elaboración de nuestros productos y disfrutar del aroma de nuestros hornos.
          </p>
          <div className="bg-gradient-to-br from-pink-100 to-amber-100 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-amber-400 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-h4 text-gray-600">
                Mapa Interactivo
              </h4>
              <p className="text-body text-gray-500 mt-2">
                Próximamente disponible
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}