import React from 'react'

export default function CuotasFlexibles(
    {
        primerMes, setPrimerMes, actualizarPrimeraCuota, segundoMes, setSegundoMes, actualizarSegundaCuota, tercerMes, setTercerMes, actualizarTercerCuota, cuartoMes, setCuartoMes, formatoSoles, handleChange
    }
) {
    return (
        <>
            <div className="w-full overflow-hidden rounded-md border border-gray-500 text-center">
                <div className="bg-blue-100 p-1">
                    <h2 className="font-bold">PAGO CUOTAS FLEXIBLES</h2>
                </div>
                <table className="w-full text-sm border-collapse table-fixed">
                    <colgroup>
                        <col className="w-[50%]" />
                        <col />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                12 MESES:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${primerMes}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, setPrimerMes)
                                    actualizarPrimeraCuota(e.target.value.replace(/[^\d]/g, ""))
                                }} />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                12 MESES:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${segundoMes}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, setSegundoMes)
                                    actualizarSegundaCuota(e.target.value.replace(/[^\d]/g, ""))
                                }} />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                12 MESES:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${tercerMes}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, setTercerMes)
                                    actualizarTercerCuota(e.target.value.replace(/[^\d]/g, ""))
                                }} />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                12 MESES:</td>
                            <td className="border border-gray-300 px-1">
                                <input type="text" className='text-center' value={`S/. ${cuartoMes}`} onChange={(e) => {
                                    const valor = e.target.value
                                    handleChange(valor, e.target.value.replace(/[^\d]/g, ""))
                                }} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
