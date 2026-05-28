import { useState } from 'react'

const CONTACTOS = ['Samuel', 'Saúl', 'Esteban', 'Eduardo', 'Violeta', 'Marcelo']

export default function Mensajes() {
  const [contactoActivo, setContactoActivo] = useState('Samuel')
  const [mensajes, setMensajes] = useState([
    { texto: 'Hola, ¿podemos revisar los ejercicios?', mio: false },
    { texto: '¡Claro! Te explico paso a paso.', mio: true },
  ])
  const [input, setInput] = useState('')

  function enviar() {
    if (!input.trim()) return
    setMensajes(prev => [...prev, { texto: input, mio: true }])
    setInput('')
  }

  function cambiarContacto(nombre) {
    setContactoActivo(nombre)
    setMensajes([{ texto: 'Hola, ¿en qué puedo ayudarte?', mio: false }])
  }

  return (
    <div className="grid grid-cols-[200px_1fr_220px] gap-4 h-[540px]">

      {/* Lista de contactos */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#E8007D] text-white text-sm font-bold px-4 py-3 uppercase tracking-wider">
          Mensajes
        </div>
        <ul>
          {CONTACTOS.map(c => (
            <li
              key={c}
              onClick={() => cambiarContacto(c)}
              className={`px-4 py-3 text-sm cursor-pointer border-b border-gray-100 flex items-center gap-2 transition
                ${c === contactoActivo ? 'bg-pink-50 text-[#E8007D] font-semibold' : 'hover:bg-gray-50'}`}
            >
              <span className={`w-2 h-2 rounded-full ${c === contactoActivo ? 'bg-green-400' : 'bg-gray-300'}`} />
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Chat */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="bg-[#E8007D] text-white px-5 py-3 font-semibold">
          {contactoActivo}
        </div>
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
          {mensajes.map((m, i) => (
            <div
              key={i}
              className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm
                ${m.mio
                  ? 'bg-[#E8007D] text-white self-end rounded-br-sm'
                  : 'bg-white text-gray-800 self-start shadow-sm rounded-bl-sm'}`}
            >
              {m.texto}
            </div>
          ))}
        </div>
        <div className="p-3 border-t flex gap-2">
          <input
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8007D]"
            placeholder="Escribe un mensaje..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && enviar()}
          />
          <button
            onClick={enviar}
            className="bg-[#E8007D] hover:bg-[#c4006a] text-white text-sm px-4 py-2 rounded-lg transition"
          >
            Enviar
          </button>
        </div>
      </div>

      {/* Panel videoconferencia */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#E8007D] text-white text-sm font-bold px-4 py-3 uppercase tracking-wider">
          Videoconferencia
        </div>
        <div className="p-4">
          <p className="font-bold text-gray-800 text-sm mb-1">Tutoria en vivo</p>
          <p className="text-xs text-gray-400 mb-4">05 de Abril - 11:00 a.m</p>
          <button
            onClick={() => alert('Uniendo a la videoconferencia...')}
            className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 rounded-lg transition"
          >
            Unirse ahora
          </button>
        </div>
        <div className="border-t p-4">
          <p className="font-bold text-gray-800 text-sm mb-1">Proxima sesion</p>
          <p className="text-xs text-gray-400 mb-4">08 de Abril - 03:00 p.m</p>
          <button className="w-full border border-gray-300 text-gray-600 text-sm py-2 rounded-lg hover:bg-gray-50 transition">
            Ver detalles
          </button>
        </div>
      </div>

    </div>
  )
}
