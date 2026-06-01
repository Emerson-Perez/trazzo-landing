'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Av. Javier Prado Este 4200, San Isidro, Lima',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+51 (01) 234-5678',
  },
  {
    icon: Mail,
    label: 'Correo',
    value: 'hola@trazzo.pe',
  },
]

type FormData = {
  nombre: string
  apellidos: string
  telefono: string
  correo: string
  mensaje: string
}

const initialForm: FormData = {
  nombre: '',
  apellidos: '',
  telefono: '',
  correo: '',
  mensaje: '',
}

export default function Contact() {
  const [form, setForm]       = useState<FormData>(initialForm)
  const [loading, setLoading] = useState(false)
  const [sent, setSent]       = useState(false)
  const [errors, setErrors]   = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const e: Partial<FormData> = {}
    if (!form.nombre.trim())    e.nombre    = 'El nombre es requerido'
    if (!form.apellidos.trim()) e.apellidos = 'Los apellidos son requeridos'
    if (!form.telefono.trim())  e.telefono  = 'El teléfono es requerido'
    if (!form.correo.trim())    e.correo    = 'El correo es requerido'
    else if (!/\S+@\S+\.\S+/.test(form.correo)) e.correo = 'Correo inválido'
    if (!form.mensaje.trim())   e.mensaje   = 'El mensaje es requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
    setForm(initialForm)
  }

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-brand-600 text-sm font-semibold tracking-widest uppercase mb-4 block">
            — Contacto
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            ¿Tienes un proyecto?
          </h2>
          <p className="text-stone-500 max-w-md mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Estamos listos
            para escucharte y crear algo increíble juntos.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display font-semibold text-xl text-stone-900 mb-6">
                Información de contacto
              </h3>
              <div className="space-y-5">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} className="text-brand-600" />
                    </div>
                    <div>
                      <div className="text-xs text-stone-400 font-medium mb-0.5">{info.label}</div>
                      <div className="text-stone-700 text-sm">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-48 bg-stone-100 border border-stone-200 flex items-center justify-center relative">
              <img
                src="https://picsum.photos/seed/mapview/500/300"
                alt="Ubicación"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <MapPin size={16} className="text-brand-600" />
                  <span className="text-xs font-medium text-stone-700">San Isidro, Lima</span>
                </div>
              </div>
            </div>

            {/* Horario */}
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100">
              <div className="text-sm font-semibold text-stone-700 mb-3">Horario de atención</div>
              <div className="space-y-1 text-sm text-stone-500">
                <div className="flex justify-between"><span>Lun — Vie</span><span>9:00 — 18:00</span></div>
                <div className="flex justify-between"><span>Sábado</span><span>9:00 — 13:00</span></div>
                <div className="flex justify-between"><span>Domingo</span><span className="text-red-400">Cerrado</span></div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center bg-brand-50 rounded-3xl p-12 border border-brand-100">
                <CheckCircle size={52} className="text-brand-600 mb-4" />
                <h3 className="font-display text-2xl font-bold text-stone-900 mb-2">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-stone-500 mb-6">
                  Gracias por contactarnos. Te responderemos en las próximas 24 horas.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-brand-600 text-sm font-medium hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-stone-50 rounded-3xl p-8 border border-stone-100"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nombre */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Nombre <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className={`form-input w-full border rounded-xl px-4 py-3 text-sm bg-white text-stone-900 placeholder-stone-400 ${
                        errors.nombre ? 'border-red-300' : 'border-stone-200'
                      }`}
                    />
                    {errors.nombre && (
                      <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
                    )}
                  </div>

                  {/* Apellidos */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Apellidos <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="apellidos"
                      value={form.apellidos}
                      onChange={handleChange}
                      placeholder="Tus apellidos"
                      className={`form-input w-full border rounded-xl px-4 py-3 text-sm bg-white text-stone-900 placeholder-stone-400 ${
                        errors.apellidos ? 'border-red-300' : 'border-stone-200'
                      }`}
                    />
                    {errors.apellidos && (
                      <p className="mt-1 text-xs text-red-500">{errors.apellidos}</p>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Teléfono <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+51 999 999 999"
                      className={`form-input w-full border rounded-xl px-4 py-3 text-sm bg-white text-stone-900 placeholder-stone-400 ${
                        errors.telefono ? 'border-red-300' : 'border-stone-200'
                      }`}
                    />
                    {errors.telefono && (
                      <p className="mt-1 text-xs text-red-500">{errors.telefono}</p>
                    )}
                  </div>

                  {/* Correo */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Correo electrónico <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="correo"
                      value={form.correo}
                      onChange={handleChange}
                      placeholder="tu@correo.com"
                      className={`form-input w-full border rounded-xl px-4 py-3 text-sm bg-white text-stone-900 placeholder-stone-400 ${
                        errors.correo ? 'border-red-300' : 'border-stone-200'
                      }`}
                    />
                    {errors.correo && (
                      <p className="mt-1 text-xs text-red-500">{errors.correo}</p>
                    )}
                  </div>

                  {/* Mensaje (full width) */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Mensaje <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntanos sobre tu proyecto o consulta..."
                      rows={5}
                      className={`form-input w-full border rounded-xl px-4 py-3 text-sm bg-white text-stone-900 placeholder-stone-400 resize-none ${
                        errors.mensaje ? 'border-red-300' : 'border-stone-200'
                      }`}
                    />
                    {errors.mensaje && (
                      <p className="mt-1 text-xs text-red-500">{errors.mensaje}</p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xs text-stone-400">
                    <span className="text-red-400">*</span> Campos obligatorios
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium px-7 py-3 rounded-full transition-colors"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensaje
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
