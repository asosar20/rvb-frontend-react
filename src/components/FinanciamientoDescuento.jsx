import React from 'react'

export default function FinanciamientoDescuento(
    {
        inicialSeleccionada, setInicialSeleccionada, inicialesDisponibles, precio_inicial, descuentoGerencial, setDescuentoGerencial, descuentoPromocional, setDescuentoPromocional, saldo_financiar, formatoSoles, handleChange
    }
) {



    return (
        <>
            <div className="w-full overflow-hidden rounded-md border border-gray-500 text-center">
                <div className="bg-blue-100 p-1">
                    <h2 className="font-bold">FINANCIAMIENTO</h2>
                </div>
                <table className="w-full text-sm border-collapse table-fixed">
                    <colgroup>
                        <col className="w-[50%]" />
                        <col />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                INICIAL:</td>
                            <td className="border border-gray-300 px-1">
                                <select value={inicialSeleccionada} onChange={(e) => {
                                    setInicialSeleccionada(e.target.value)
                                }}>
                                    {
                                        inicialesDisponibles.map((i) => (
                                            <option key={i} value={i}>{formatoSoles(i)}</option>
                                        ))
                                    }
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                PRECIO CON INICIAL:</td>
                            <td className="border border-gray-300 px-1"> {formatoSoles(precio_inicial)}</td>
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
                                SALDO A FINANCIAR:</td>
                            <td className="border border-gray-300 px-1 font-bold text-red-600">{formatoSoles(saldo_financiar)}</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                INTERESES:</td>
                            <td className="border border-gray-300 px-1">S/0.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
