import React from 'react'

export default function AreaUbicacion(
    {
        modeloM2, setModeloM2, seleccionarModelo, modelosM2, areaTotal, ubicacion, precio, formatoSoles
    }
) {
    return (
        <>
            <div className="w-full overflow-hidden rounded-md border border-gray-500 text-center">
                <table className="w-full text-sm border-collapse table-fixed">
                    <colgroup>
                        <col className="w-[50%]" />
                        <col />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                ÁREA CONSTRUIDA:</td>
                            <td className="border border-gray-300 px-1">
                                <select
                                    value={modeloM2}
                                    onChange={(e) => {
                                        const nuevoModelo = e.target.value
                                        setModeloM2(nuevoModelo)
                                        seleccionarModelo(nuevoModelo)
                                    }}
                                >
                                    {modelosM2.map((m) => (
                                        <option key={m} value={m}>{m} m²</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                ÁREA TOTAL:</td>
                            <td className="border border-gray-300 px-1">{areaTotal}</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                UBICACIÓN:</td>
                            <td className="border border-gray-300 px-1">{ubicacion}</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                PRECIO:</td>
                            <td className="border border-gray-300 px-1 font-bold text-red-600">{formatoSoles(precio)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
