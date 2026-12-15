import MagiaDoJSX from '@/components/MagiaDoJSX/MagiaDoJSX'
import React from 'react'
import Link from 'next/link'

export default function page () {
  return (
    <div>
      <header className="flex flex-col items-center">
        <h1>React & Next.js</h1>
        <nav className= "flex gap-4">
          <Link href="/">Intro</Link>
          <Link href="/sobre">Sobre</Link>
          <Link href="/caracteristicas">Características</Link>
          <Link href="/tecnologias">Tecnologias</Link>
          <Link href="/contador">Contador</Link>
          <Link href="/input">Inputs</Link>
          <Link href="/produtos">Produtos</Link>
        </nav>
      </header>
      <h2>Interfaces Modernos</h2>
      <p>Bem vindo à minha app em React e Next.js.</p>
      <MagiaDoJSX />
    </div>
  )
}
