import { ReceiptText } from 'lucide-react'
import React from 'react'
import type { DataDetalleCompra, DetalleListCompra } from '../../types'
import { tipoEstado } from '../../helpers'

type ModalDetalleProps = {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  detalleCompra: DetalleListCompra[]
  dataDetalleCompra: DataDetalleCompra
}


export default function ModalDetalle({isOpen, setIsOpen, detalleCompra, dataDetalleCompra}: ModalDetalleProps) {

    const handleClickBackdrop = () => {
        setIsOpen(false)
    }

    const total = detalleCompra.reduce((acum, num) => {

        return acum + num.total
    }, 0)

    return (
        <>
            <div className="h-screen flex items-center justify-center">
                {isOpen && (
                    
                    <div className="fixed inset-0 z-50 flex items-center justify-center">
                        
                        {/* Backdrop con animación */}
                        <div
                        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 
                        opacity-20"
                        onClick={handleClickBackdrop}
                        ></div>

                        {/* Contenido del modal con animación */}
                        <div
                        className="relative bg-white rounded-md shadow-lg p-6 w-2xl z-10"
                        >
                            <div className="flex items-center gap-2 px-1.5 py-1.5">
                                <ReceiptText size={17}  />
                                <p className="font-medium text-gray-700">{dataDetalleCompra.numCompra}</p>
                            </div>

                            <div className='flex gap-14 mt-4'>
                                <div className='flex-col gap-1.5'>

                                    <div className='items-start'>
                                        <span className="text-sm text-gray-500 font-medium">Proveedor</span>
                                        <p className="text-sm text-gray-700 font-medium">
                                            {dataDetalleCompra.proveedor}
                                        </p>
                                    </div>
                                    <div className=''>
                                        <span className="text-sm text-gray-500 font-medium">Estado</span>
                                        <p className= {`w-fit ${tipoEstado(dataDetalleCompra.estado)} text-white text-xs font-semibold tracking-wider me-2 px-2.5 py-0.5 rounded-lg`}>
                                            {dataDetalleCompra.estado}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <div className='items-start'>
                                        <span className="text-sm text-gray-500 font-medium">Fecha</span>
                                        <p className="text-sm text-gray-700 font-medium">
                                            {dataDetalleCompra.fecha}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <table className='w-full text-sm text-left rtl:text-right text-gray-500 mt-5'>
                                <thead className="text-sm text-gray-700  capitalize bg-gray-50">
                                    <tr className="">
                                        <th scope="col" className="pl-2 text-left py-3 font-medium">
                                            Producto
                                        </th>
                                        <th scope="col" className=" py-3 font-medium">
                                            Cantidad
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left font-medium ">
                                            Costo
                                        </th>
                                        <th scope="col" className="pr-3 text-right py-3 font-medium">
                                            Total
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {detalleCompra.map((item) => (
                                        <tr key={item.id} className='bg-white border-b border-gray-200'>
                                            <td className="pl-2 py-4 text-gray-700">
                                                {item.producto}
                                            </td>
                                            <td className="py-4 text-gray-700">
                                                {item.cantidad}
                                            </td>
                                            <td className="pl-2 py-4 text-gray-700">
                                                {item.precio.toFixed(2)}
                                            </td>
                                            <td className="py-4 pr-3 text-right text-gray-700">
                                                {item.total}
                                            </td>
                                        </tr>
                                    ))}

                                </tbody>
                            </table>
                            <div className=" p-2 mt-2 flex flex-col items-end border-b-2 border-gray-200 px-0.5 pb-1">
                                <div className="flex justify-between w-full max-w-64 mt-1.5 px-0.5">
                                    <p className="font-medium text-lg text-gray-600">Total</p>
                                    <span className="font-medium text-lg text-gray-700">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                )}


            </div>            

        </>
    )
}








