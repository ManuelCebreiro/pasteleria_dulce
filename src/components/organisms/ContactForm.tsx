"use client";

import Button from "@/components/atoms/Button";
import React, { useState } from "react";

export interface ContactFormProps {
  className?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ className }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    // Aquí se enviaría el formulario
    alert("¡Gracias por contactarnos! Te responderemos pronto.");
  };

  return (
    <div className={className}>
      <h2 className="text-h2 mb-8">Envíanos un Mensaje</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="nombre"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Nombre *
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              required
              value={formData.nombre}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
              placeholder="Tu nombre completo"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
              placeholder="tu@email.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="telefono"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Teléfono
            </label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
              placeholder="+52 55 1234 5678"
            />
          </div>

          <div>
            <label
              htmlFor="asunto"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Asunto *
            </label>
            <select
              id="asunto"
              name="asunto"
              required
              value={formData.asunto}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
            >
              <option value="">Selecciona un asunto</option>
              <option value="pedido-personalizado">Pedido Personalizado</option>
              <option value="evento-especial">Evento Especial</option>
              <option value="consulta-general">Consulta General</option>
              <option value="sugerencia">Sugerencia</option>
              <option value="otro">Otro</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="mensaje"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Mensaje *
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            required
            rows={6}
            value={formData.mensaje}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors resize-none"
            placeholder="Cuéntanos sobre tu pedido o consulta..."
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="px-8">
            Enviar Mensaje
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
