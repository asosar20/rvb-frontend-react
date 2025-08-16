import React from 'react'

export default function CuotasFijas(
    {
        cuota_mensual, formatoSoles
    }
) {
    return (
        <>
            <div className="w-full overflow-hidden rounded-md border border-gray-500 text-center">
                <div className="bg-blue-100 p-1">
                    <h2 className="font-bold">PAGO CUOTAS FIJAS</h2>
                </div>
                <table className="w-full text-sm border-collapse table-fixed">
                    <colgroup>
                        <col className="w-[50%]" />
                        <col />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                CUOTA MENSUAL:</td>
                            <td className="border border-gray-300 px-1">{formatoSoles(cuota_mensual)}</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 bg-gray-100 font-semibold px-1 whitespace-nowrap align-top">
                                TIEMPO:</td>
                            <td className="border border-gray-300 px-1">48 MESES</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
