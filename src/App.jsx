import { useEffect, useState } from 'react'
import './App.css'
import DatosCliente from './components/DatosCliente'
import ManzanaLote from './components/ManzanaLote'
import AreaUbicacion from './components/AreaUbicacion'
import FinanciamientoDescuento from './components/FinanciamientoDescuento'
import CuotasFijas from './components/CuotasFijas'
import CuotasFlexibles from './components/CuotasFlexibles'
import PrecioContado from './components/PrecioContado'
import logoArena from './assets/logo/logo.png';

<img src={logoArena} alt="Logo Arena" className="h-12" />

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [casas, setCasas] = useState([])
  const [casasFiltradas, setCasasFiltradas] = useState([])
  const [modeloM2, setModeloM2] = useState(37.5)
  const [manzanasFiltradas, setManzanasFiltradas] = useState([])
  const [loteFiltradas, setLoteFiltradas] = useState([])
  const [manzana, setManzana] = useState("A")
  const [lote, setLote] = useState(1)
  const modelosM2 = [37.5, 50.6, 81.75]
  const [inicialesDisponibles, setInicialesDisponibles] = useState([])
  const [inicialSeleccionada, setInicialSeleccionada] = useState(0)

  const [descuentoGerencial, setDescuentoGerencial] = useState(3500)
  const [descuentoPromocional, setDescuentoPromocional] = useState(3000)
  const [cliente, setCliente] = useState("ALEXANDER SOSA RUIZ")

  function formatoSoles(valor) {
    if (!valor) return '--'
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2
    }).format(valor)
  }

  const handleChange = (valor, metodo) => {
    const valorNumerico = valor.replace(/[^\d]/g, "");
    metodo(Number(valorNumerico));
  };

  useEffect(() => {
    const casasGuardadas = localStorage.getItem("casas")

    if (casasGuardadas) {
      const parsed = JSON.parse(casasGuardadas)
      setCasas(parsed)
      const inicial = parsed.filter(c => c.modulo_m2 === 37.5)
      const iniciales = Object.keys(inicial[0] || {})
        .filter((key) => key.startsWith("inicial_") && inicial[0][key] !== null)
        .map((key) => Number(key.replace("inicial_", "")))
      setInicialSeleccionada(iniciales[0])
      setInicialesDisponibles([...iniciales])
      setCasasFiltradas(inicial)
      setManzanasFiltradas([...new Set(inicial.map(c => c.manzana))])
      setLoteFiltradas([...new Set(inicial.map(c => c.lote))])
      setIsLoading(false)
    } else {
      fetch('https://rvb-backend.onrender.com/casas')
        .then((response) => response.json())
        .then((data) => {
          setCasas(data.data)
          const inicial = data.data.filter(c => c.modulo_m2 === 37.5)
          const iniciales = Object.keys(inicial[0] || {})
            .filter((key) => key.startsWith("inicial_") && inicial[0][key] !== null)
            .map((key) => Number(key.replace("inicial_", "")))
          setInicialSeleccionada(iniciales[0])
          setInicialesDisponibles([...iniciales])
          setCasasFiltradas(inicial)
          setManzanasFiltradas([...new Set(inicial.map(c => c.manzana))])
          setLoteFiltradas([...new Set(inicial.map(c => c.lote))])
          setIsLoading(false)
          localStorage.setItem("casas", JSON.stringify(data.data))
        })
    }
  }, [])



  function seleccionarModelo(modelo) {
    const nuevasCasas = casas.filter((c) => c.modulo_m2 === Number(modelo))
    setCasasFiltradas(nuevasCasas)
    setManzanasFiltradas([...new Set(nuevasCasas.map(c => c.manzana))])
    setManzana("")
    setLote("")
    setInicialesDisponibles([])
  }

  function seleccionarManzana(manzana) {
    const nuevasCasas = casas
      .filter((c) => c.modulo_m2 === Number(modeloM2))
      .filter((c) => c.manzana === manzana)
    setCasasFiltradas(nuevasCasas)
    setLoteFiltradas([...new Set(nuevasCasas.map(c => c.lote))])
    setLote("")
  }

  function seleccionarLote(lote) {
    const nuevasCasas = casas
      .filter((c) => c.modulo_m2 === Number(modeloM2))
      .filter((c) => c.manzana === manzana)
      .filter((c) => c.lote === Number(lote));

    setCasasFiltradas(nuevasCasas);

    const iniciales = Object.keys(nuevasCasas[0] || {})
      .filter((key) => key.startsWith("inicial_") && nuevasCasas[0][key] !== null)
      .map((key) => Number(key.replace("inicial_", "")));

    setInicialesDisponibles(iniciales);

    if (iniciales.length > 0) {
      setInicialSeleccionada(iniciales[0]);
    }
  }


  const areaTotal = (manzana !== "" && lote !== "")
    ? casasFiltradas[0]?.['area_total'] + " m²"
    : "";

  const ubicacion = (manzana != "" && lote != "") ? casasFiltradas[0]?.['ubicacion'] : "";


  const precio = (manzana !== "" && lote !== "" && inicialSeleccionada)
    ? casasFiltradas[0]?.[`inicial_${inicialSeleccionada}`]
    : "";

  const precio_inicial = (manzana !== "" && lote !== "" && inicialSeleccionada)
    ? casasFiltradas[0]?.[`inicial_${inicialSeleccionada}`] - inicialSeleccionada
    : "";


  const saldo_financiar = (manzana !== "" && lote !== "" && inicialSeleccionada)
    ? precio_inicial - descuentoGerencial - descuentoPromocional
    : "";

  const cuota_mensual = (manzana !== "" && lote !== "" && inicialSeleccionada)
    ? ((saldo_financiar) / 48).toFixed(2)
    : "";

  const [primerMes, setPrimerMes] = useState(cuota_mensual)
  const [segundoMes, setSegundoMes] = useState(cuota_mensual)
  const [tercerMes, setTercerMes] = useState(cuota_mensual)
  const [cuartoMes, setCuartoMes] = useState(cuota_mensual)

  useEffect(() => {
    setPrimerMes(cuota_mensual);
    setSegundoMes(cuota_mensual);
    setTercerMes(cuota_mensual);
    setCuartoMes(cuota_mensual);
  }, [cuota_mensual]);

  function actualizarPrimeraCuota(cuota) {
    const calculo = ((saldo_financiar - (cuota * 12)) / 36).toFixed(2)
    setSegundoMes(calculo)
    setTercerMes(calculo)
    setCuartoMes(calculo)

  }


  function actualizarSegundaCuota(cuota) {
    const calculo = ((saldo_financiar - (cuota * 12) - (primerMes * 12)) / 24).toFixed(2)
    setTercerMes(calculo)
    setCuartoMes(calculo)

  }

  function actualizarTercerCuota(cuota) {
    const calculo = ((saldo_financiar - (cuota * 12) - (primerMes * 12) - (segundoMes * 12)) / 12).toFixed(2)
    setCuartoMes(calculo)

  }

  const bono_contado = (manzana != "" && lote != "") ? casasFiltradas[0]?.['bono_contado'] : 0;

  const precio_contado = (manzana != "" && lote != "") ? Number(bono_contado) - Number(descuentoGerencial) - Number(descuentoPromocional) : 0;

  const modelosCasas = [
    {
      tipo: 'CASA TIPO 1',
      numeroPisos: 1,
      areaConstruida: '37.50 m²',
      ambientes: {
        general: [
          '01 AMBIENTE PARA SALA, COMEDOR Y ÁREA DE COCINA',
          '02 DORMITORIOS',
          '01 BAÑO COMPLETO (CON LAVATORIO, DUCHA E INODORO)',
          'ZONA DE LAVANDERÍA (ÁREA NO TECHADA CON CERCO PERIMÉTRICO)'
        ]
      }
    },
    {
      tipo: 'CASA TIPO 2',
      numeroPisos: 1,
      areaConstruida: '50.60 m²',
      ambientes: {
        general: [
          '01 AMBIENTE PARA SALA, COMEDOR Y ÁREA DE COCINA',
          '03 DORMITORIOS',
          '02 BAÑOS COMPLETOS (CON LAVATORIO, DUCHA E INODORO)',
          '01 PASADIZO, ZONA DE LAVANDERÍA (ÁREA NO TECHADA CON CERCO PERIMÉTRICO)'
        ]
      }
    },
    {
      tipo: 'CASA TIPO 3',
      numeroPisos: 2,
      areaConstruida: '81.75 m²',
      ambientes: {
        primerPiso: [
          '01 AMBIENTE PARA SALA, COMEDOR Y COCINA',
          '01 ESTUDIO',
          '02 BAÑO DE VISITA (CON LAVATORIO E INODORO)',
          '01 ESCALERA QUE LLEVA AL SEGUNDO PISO, ZONA DE LAVANDERIA (AREA NO TECHADA CON CERCO PERIMETRICO)'
        ],
        segundoPiso: [
          '01 HALL',
          '01 DORMITORIO PRINCIPAL CON BAÑO COMPLETO (CON LAVATORIO, DUCHA E INODORO).',
          '02 DORMITORIOS.',
          '01 BAÑO COMPLETO (CON LAVATORIO, DUCHA E INODORO)'
        ]
      }
    }
  ];

  const modeloSeleccionado = modelosCasas.find(m => m.areaConstruida.includes(modeloM2));

  return (


    <>


      <div
        className="m-6 p-6 font-sans text-sm text-black bg-white max-w-xl mx-auto space-y-6 border border-gray-300 shadow-md">
        <div className="flex justify-between items-center border-b pb-4">
          <img src={logoArena} alt="Logo Arena" className="h-12" />
          <h1 className="text-xl font-bold text-center">
            {isLoading ? 'CARGANDO...' : 'COTIZACIÓN'}
          </h1>
          <img src={logoArena} alt="Logo RVB" className="h-12" />
        </div>


        <DatosCliente
          cliente={cliente}
          setCliente={setCliente}
        />

        {modeloSeleccionado && (
          <div className="bg-blue-100 p-4 rounded">
            <p><strong>{modeloSeleccionado.tipo}</strong></p>
            <p>
              ÁREA CONSTRUIDA DE {modeloSeleccionado.areaConstruida} ({modeloSeleccionado.numeroPisos} {modeloSeleccionado.numeroPisos === 1 ? 'PISO' : 'PISOS'}), EN LA CUAL SE CONSIDERA LOS AMBIENTES:
            </p>

            <ul className="list-disc ml-6">
              {modeloSeleccionado.ambientes.general ? (
                modeloSeleccionado.ambientes.general.map((ambiente, index) => (
                  <li key={index}>{ambiente}</li>
                ))
              ) : (
                <>
                  <li><strong>PRIMER PISO:</strong></li>
                  {modeloSeleccionado.ambientes.primerPiso.map((ambiente, index) => (
                    <li key={`p1-${index}`}>{ambiente}</li>
                  ))}
                  <li><strong>SEGUNDO PISO:</strong></li>
                  {modeloSeleccionado.ambientes.segundoPiso.map((ambiente, index) => (
                    <li key={`p2-${index}`}>{ambiente}</li>
                  ))}
                </>
              )}
            </ul>
          </div>
        )}


        <ManzanaLote
          manzana={manzana}
          setManzana={setManzana}
          lote={lote}
          setLote={setLote}
          manzanasFiltradas={manzanasFiltradas}
          loteFiltradas={loteFiltradas}
          seleccionarManzana={seleccionarManzana}
          seleccionarLote={seleccionarLote}
        />



        <AreaUbicacion
          modeloM2={modeloM2}
          setModeloM2={setModeloM2}
          seleccionarModelo={seleccionarModelo}
          modelosM2={modelosM2}
          areaTotal={areaTotal}
          ubicacion={ubicacion}
          precio={precio}
          formatoSoles={formatoSoles}
        />

        <FinanciamientoDescuento
          inicialSeleccionada={inicialSeleccionada}
          setInicialSeleccionada={setInicialSeleccionada}
          inicialesDisponibles={inicialesDisponibles}
          precio_inicial={precio_inicial}
          descuentoGerencial={descuentoGerencial}
          setDescuentoGerencial={setDescuentoGerencial}
          descuentoPromocional={descuentoPromocional}
          setDescuentoPromocional={setDescuentoPromocional}
          saldo_financiar={saldo_financiar}
          formatoSoles={formatoSoles}
          handleChange={handleChange}
        />

        <CuotasFijas cuota_mensual={cuota_mensual} formatoSoles={formatoSoles} />

        <CuotasFlexibles
          primerMes={primerMes}
          setPrimerMes={setPrimerMes}
          actualizarPrimeraCuota={actualizarPrimeraCuota}
          segundoMes={segundoMes}
          setSegundoMes={setSegundoMes}
          actualizarSegundaCuota={actualizarSegundaCuota}
          tercerMes={tercerMes}
          setTercerMes={setTercerMes}
          actualizarTercerCuota={actualizarTercerCuota}
          cuartoMes={cuartoMes}
          setCuartoMes={setCuartoMes}
          formatoSoles={formatoSoles}
          handleChange={handleChange}
        />

        <PrecioContado
          bono_contado={bono_contado}
          descuentoPromocional={descuentoPromocional}
          setDescuentoPromocional={setDescuentoPromocional}
          descuentoGerencial={descuentoGerencial}
          setDescuentoGerencial={setDescuentoGerencial}
          precio_contado={precio_contado}
          formatoSoles={formatoSoles}
          handleChange={handleChange}
        />

        <div className="text-sm mt-4 p-4 bg-gray-50 rounded-md border border-gray-200 space-y-1">
          <p><strong className="text-gray-700">Nota:</strong> Los descuentos promocionales solo tienen vigencia de 3 días
            hábiles contando desde
            la recepción de dicho documento.</p>
          <p><strong className="text-gray-700">N° DE CUENTA:</strong></p>
          <p className="ml-4"> BCP: 3057104402043 | CCI: 00230500710440204317</p>
          <p className="ml-4">BBVA: 0011-0285-0100211212 | CCI: 011-285-000100211212-44</p>
          <p><strong className="text-gray-700">EMPRESA:</strong> RVB CONSTRUCTORA S.A.C.</p>
          <p><strong className="text-gray-700">CORREO:</strong> <a href="mailto:postventa@rvb.com.pe"
            className="text-blue-600 underline">postventa@rvb.com.pe</a></p>
        </div>


        <div className="flex space-x-4 justify-center mt-4 text-gray-600">
          <span>📘</span>
          <span>📸</span>
          <span>💬</span>
          <span>▶️</span>
        </div>

        <div className="flex justify-around mt-20 text-sm">
          <div className="text-center space-y-1">
            <div className="border-t-2 border-gray-700 w-48 mx-auto"></div>
            <p className="mt-1 font-bold">GERENTE ADMINISTRATIVA:</p>
            <p>NANCY RIMARACHIN</p>
          </div>

          <div className="text-center space-y-1">
            <div className="border-t-2 border-gray-700 w-48 mx-auto"></div>
            <p className="mt-1 font-bold">GERENTE COMERCIAL:</p>
            <p>IVAN RIMARACHIN</p>
          </div>
        </div>

      </div >

    </>
  )
}
export default App
