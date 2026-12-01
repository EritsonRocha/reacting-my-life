'use client'

import React from 'react'
import { useState, useEffect } from 'react'

export default function Relogio() {
    const [hora, setHora] = useState('')

    useEffect(() => {
        function atualizarHora() {
            setHora(new Date().toLocaleTimeString('pt-PT'))
        }

        atualizarHora()

        const intervalo = setInterval(atualizarHora, 1000)
        return () => clearInterval (intervalo)
    })
  return (
    <p>
        {hora}
    </p>
  )
}
