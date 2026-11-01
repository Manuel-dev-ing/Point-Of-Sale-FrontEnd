import { CalendarDays, CircleDollarSign, PackagePlus, Plus, ReceiptText, ShoppingCartPlus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CardStatistics from '../components/CardStatistics'
import SearchInput from '../components/SearchInput'
import { useQuery } from '@tanstack/react-query'
import { getSales } from '../services/VentasAPI'
import type { detallesVentas, Ventas } from '../types'
import ModalDetalleVenta from '../components/ventas/ModalDetalleVenta'
import { da } from 'zod/v4/locales'
import PaginationBack from '../components/PaginationBack'


export default function ConsultSales() {
    const [recordsPorPagina, setRecordPorPagina] = useState<number>(5)
    const [pagina, setPagina] = useState<number>(1)
    const [ventas, setVentas] = useState<Ventas[]>()
    const [open, setIsOpen] = useState<boolean>(false)
    const [detalleVenta, setDetalleVenta] = useState<detallesVentas[]>([])

    const { data, isLoading, isError } = useQuery({
        queryFn: () => getSales(pagina, recordsPorPagina),
        queryKey: ['Clients', pagina, recordsPorPagina]

    })

    useEffect(() => {

        if (!data?.length) {
            return;
        }
        
        const resultado = [...data]
        setVentas(resultado)

    }, [data])

    // console.log(ventas);
    


    const handleChangeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    
        // if (Number(e.target.value) !== 0) {
            
        //     const id_categoria = Number(e.target.value)
        //     const categoria = dataCategory?.find(x => x.id === id_categoria)
            
        //     setCategoria(categoria!.nombre)

        //     setSelect(e.target.value)
        //     return
        // }

        // setSelect(e.target.value.toString())
        // setCategoria('')
    }

    const handleChangeBuscar = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value);
        // let valor = e.target.value

        // const resultado = data?.filter( x => x.nombre.includes(valor) || x.codigoBarras.includes(valor))
        // setProducts(resultado)
    }

    const handleClickDetalle = (data: detallesVentas[]) => {
        setIsOpen(true)
        console.log("detalle venta...");
        console.log(data);
        setDetalleVenta(data)

    }

    return (
        <>
            <div className='flex items-center justify-between'>

                <div>
                    <h1 className='text-2xl font-bold text-gray-700'>Ventas Registradas</h1>
                    <p className='text-gray-600 text-sm'>
                        Consulta movimientos, pagos, y productos vendidos.
                    </p>
                </div>   

                <Link to={'/products/add'} type="button" className="flex items-center gap-4 text-white cursor-pointer btn-blue font-medium rounded text-sm px-5 py-2.5">
                    <ShoppingCartPlus size={17} />
                    Nueva Venta
                </Link>
            
            </div>

            <div className='flex justify-between mt-5'>
                <CardStatistics label='Ventas Completadas' value={10} Icon={ReceiptText} iconColor='#4573a1' />

                <CardStatistics label='Ingresos' value={131900} Icon={CircleDollarSign} iconColor='#4573a1' />

                <CardStatistics label='Ticket Promedio' value={831900} Icon={PackagePlus} iconColor='#4573a1' />

            </div>

            <div 
            className='border border-gray-300 mt-5 p-4 rounded bg-white '>

                <h3 className='text-sm font-semibold mb-2'>Buscar y filtrar</h3>   
                <div className=' flex gap-3 justify-between'>

                    <SearchInput handleChangeBuscar={handleChangeBuscar} />

                    <div className='relative w-full max-w-[170px]'>
                        
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <CalendarDays size={16} color='#6c7c93' />
                        </div>


                        <input 
                        className='w-full text-gray-700 text-sm border border-gray-300 rounded-md p-3 ps-10 py-2.5 focus:border-[#4573a1] focus:border-2 outline-none' type="date" name="" id="" />
                    </div>
                    <div className='relative w-full max-w-[170px]'>
                        
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <CalendarDays size={16} color='#6c7c93' />
                        </div>


                        <input 
                        className='w-full text-gray-700 text-sm border border-gray-300 rounded-md p-3 ps-10 py-2.5 focus:border-[#4573a1] focus:border-2 outline-none' type="date" name="" id="" />
                    </div>
                </div>
            </div>

            <div className='mt-4 p-3 rounded border border-gray-300 bg-white'>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm text-gray-600  capitalize bg-gray-50 ">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Folio
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Fecha
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Cliente
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Productos
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium text-right">
                                    Total
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {ventas?.map((item)=>(
                                <tr key={item.id} className="bg-white border-b border-gray-200">
                                    <td className="px-6 py-4">
                                        <span className='font-medium text-gray-600'>{item.folio}</span> 
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className='text-gray-600'>

                                            {item.fecha}                                        
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className='text-gray-600'>
                                            {item.cliente}
                                        </span>                                         
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className='text-gray-600'>
                                            {item.productos} articulos    
                                        </span>                                         
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className='font-medium text-gray-600'>
                                            ${item.total.toFixed(2)}
                                        </span>                                         
                                    </td>
                                    <td className='px-6 py-4'>
                                        <button className='border border-gray-300 rounded py-2 px-2.5 cursor-pointer btn-edit-hover bg-gray-100 text-gray-800 font-medium text-xs w-24'
                                        onClick={() => handleClickDetalle(item.detalleVenta)}>
                                            Ver Historial
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <PaginationBack 
                    pagina={pagina}
                    recordsPorPagina={recordsPorPagina}
                    setPagina={setPagina}
                /> 
            </div>    
            <ModalDetalleVenta isOpen={open} setIsOpen={setIsOpen} detallesVenta={detalleVenta} />

        </>
    )
}
