import React, { useState } from 'react'

export default function ManzanaLote(
    {
        manzana, setManzana, lote, setLote, manzanasFiltradas, loteFiltradas, seleccionarManzana, seleccionarLote
    }
) {


    return (
        <>
            <div className="grid grid-cols-4 text-center rounded-md border border-gray-500">
                <div className="font-bold border-r border-gray-400">MZ</div>
                <div className="border-r border-gray-400">

                    <select
                        value={manzana}
                        onChange={(e) => {
                            const nuevaManzana = e.target.value
                            setManzana(nuevaManzana)
                            if (nuevaManzana !== "") seleccionarManzana(nuevaManzana)
                        }}
                    >
                        <option value="">Todas las manzanas</option>
                        {manzanasFiltradas.map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                </div>
                <div className="font-bold border-r border-gray-400">LT</div>
                <div>
                    <select
                        value={lote}
                        onChange={(e) => {
                            const nuevoLote = e.target.value
                            setLote(nuevoLote)
                            if (nuevoLote !== "") seleccionarLote(nuevoLote)
                        }}
                    >
                        <option value="">Todas los lotes</option>
                        {loteFiltradas.map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                </div>
            </div>
        </>
    )
}
