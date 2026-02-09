import { useState } from 'react'
import './App.css'

/* =========================
   RODAPÉ (PADRÃO ARQ 1)
========================= */
export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="bg-blue-500 p-4 text-white text-center">

      <h2 className='font-bold text-3xl p-5'>Prefeitura Municipal de Bom Jardim - RJ</h2>

      <div className='flex  justify-between w-full max-w-5xl mx-auto mt-4 text-left p-10'>

        <ul className='flex flex-col gap-1'>
          <li className='font-bold'>Institucional</li>
          <li>Prefeito Affonso Monnerat</li>
          <li>CNPJ: 10.293.074/0001-17</li>
        </ul>

        <ul className='flex flex-col gap-1'>
          <li className='font-bold'>Contatos</li>
          <li>(22) 2566-2916</li>
          <li>ouvidoriabomjardim@gmail.com</li>
        </ul>

        <ul className='flex flex-col gap-1'>
          <li className='font-bold'>Endereço e horário</li>
          <li>R. Nilo Peçanha, 68 - Centro, 28660-000</li>
          <li>Segunda a sexta de 9 às 17h</li>
        </ul>
      </div>

      <p className="text-sm">
        &copy; {ano} Diário Oficial. Todos os direitos reservados.
      </p>
    </footer>
  );
}


export default Rodape
