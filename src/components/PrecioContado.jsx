import React from 'react'

export default function PrecioContado(
    {
        bono_contado, descuentoPromocional, setDescuentoPromocional, descuentoGerencial, setDescuentoGerencial, precio_contado, formatoSoles
    }
) {
    return (
        <>
            <div className="w-full overflow-hidden rounded-md border border-gray-500 text-center">
                <div className="bg-blue-100 p-1">
                    <h2 className="font-bold">CONTADO</h2>
                </div>
                <table className="w-full text-sm border-collapse table-fixed">
                    <colgroup>
                        <col className="w-[50%]" />
                        <col />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                PRECIO A PAGAR:</td>
                            <td className="border border-gray-300 px-1">{formatoSoles(bono_contado)}</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                DESCUENTO PROMOCIONAL:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${descuentoPromocional}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, setDescuentoPromocional)
                                }} />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                DESCUENTO GERENCIAL:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${descuentoGerencial}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, setDescuentoGerencial)
                                }} />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                PRECIO CONTADO:</td>
                            <td className="border border-gray-300 px-1">{formatoSoles(precio_contado)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </>
    )
}
