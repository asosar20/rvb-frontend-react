import React, { useState } from 'react'

export default function DatosCliente({
  cliente, setCliente
}) {
  return (
    <>
      <table className="table-auto rounded-md border border-gray-500 w-full text-sm">
        <tbody>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">PROYECTO:</td>
            <td className="p-1">ARENA BLANCA</td>
          </tr>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">DISTRITO:</td>
            <td className="p-1">PIMENTEL - CHICLAYO</td>
          </tr>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">EMPRESA PROMOTORA:</td>
            <td className="p-1">RVB CONSTRUCTORA S.A.C.</td>
          </tr>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">RUC:</td>
            <td className="p-1">20613566377</td>
          </tr>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">PARTIDA:</td>
            <td className="p-1">11387476</td>
          </tr>
          <tr className="border-b">
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">DIRECCIÓN FISCAL:</td>
            <td className="p-1">CALLE 7 DE ENERO #740 - CERCADO CHICLAYO</td>
          </tr>
          <tr>
            <td className="bg-gray-100 font-semibold px-1 whitespace-nowrap">CLIENTE:</td>
            <td className="p-1">
              <input type="text" name="cliente" id="cliente" value={cliente} onChange={(e) => setCliente(e.target.value)}
                className="w-full border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xs" />
            </td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
