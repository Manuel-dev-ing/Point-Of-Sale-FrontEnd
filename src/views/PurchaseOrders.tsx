import React, { useEffect, useState } from 'react'
import CardStatistics from '../components/CardStatistics'
import { Calendar, CircleCheck, CircleX, Eye, Package, Plus, Trash, TriangleAlert } from 'lucide-react'
import SearchInput from '../components/SearchInput'
import { Link } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { aprobarCompra, cancelarCompra, getPurchases, pendienteCompra, totalCompras, totalPending, totalSpend } from '../services/ComprasAPI'
import type { DataDetalleCompra, DetalleListCompra, ListCompra, numberFormData } from '../types'
import { da, tr } from 'zod/v4/locales'
import { toast } from 'react-toastify'
import ModalDetalle from '../components/orden_compra/ModalDetalle'
import { tipoEstado } from '../helpers'
import PaginationBack from '../components/PaginationBack'

export default function PurchaseOrders() {
    const [recordsPorPagina, setRecordPorPagina] = useState<number>(5)
    const [pagina, setPagina] = useState<number>(1)
    const [compras, setCompras] = useState<ListCompra[]>()
    const [isOpen, setIsOpen] = useState(false);
    const [detalleCompra, setDetalleCompra] = useState<DetalleListCompra[]>([])
    const [dataDetalleCompra, setDataDetalleCompra] = useState<DataDetalleCompra>({} as DataDetalleCompra)

    const { data, isLoading, isError } = useQuery({
        queryFn: () => getPurchases(pagina, recordsPorPagina),
        queryKey: ['Compras', pagina, recordsPorPagina]
    })

    const { data: dataTotalCompras, isLoading: isLoadingTotalComptas, isError: isErrorTotalCompras } = useQuery<number>({
        queryFn: totalCompras,
        queryKey: ['Total Compras']
    })

    const { data: dataTotalPending, isLoading: isLoadingTotalPending, isError: isErrorTotalPending } = useQuery<number>({
        queryFn: totalPending,
        queryKey: ['totalPending']
    })

    const { data: dataTotalSpend, isLoading: isLoadingTotalSpend, isError: isErrorTotalSpend } = useQuery<number>({
        queryFn: totalSpend,
        queryKey: ['totalSpend']
    })


    const mutationCancel = useMutation({
        mutationFn: cancelarCompra,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {
            toast.success("Compra cancelada")
        }

    })

    const mutationAprobar = useMutation({
        mutationFn: aprobarCompra,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {
            toast.success("Compra aprobada")
        }

    })

    const mutationPendiente = useMutation({
        mutationFn: pendienteCompra,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {
            // toast.success("Compra aprobada")
        }

    })

    useEffect(() => {

        if (!data?.length) {
            return;
        }
        
        const resultado = [...data]
        
        setCompras(resultado)

    }, [data])
    

    

    const handleChangeBuscar = (e: React.ChangeEvent<HTMLInputElement>) => {
        let valor = e.target.value

        const resultado = data?.filter( x => x.numCompra.includes(valor) || x.proveedor.includes(valor))
        setCompras(resultado)
    }

  

    const handleClickDetalle = (detalle : DetalleListCompra[], compra: ListCompra) => {
        setIsOpen(true)
        setDetalleCompra(detalle)

        const data = {
            numCompra: compra.numCompra,
            proveedor: compra.proveedor,
            fecha: compra.fecha,
            estado: compra.estado
        }

        setDataDetalleCompra(data)

    }

    const handleClickAprobar = (item:number) => {
        const objid : numberFormData = {
            id: item
        } 

        mutationAprobar.mutate(objid)
    }


    const handleClickPendiente = (item:number) => {
        const objid : numberFormData = {
            id: item
        } 

        mutationPendiente.mutate(objid)
    
    }


    const handleClickCancelar = (item:number) => {
        const objid : numberFormData = {
            id: item
        } 
        mutationCancel.mutate(objid)   
    
    }

    return (
        <>
            <div className='flex justify-between'>
            
                <CardStatistics label='Total Ordenes' value={dataTotalCompras} Icon={Package} iconColor='#4573a1' />

                <CardStatistics label='Pendientes' value={dataTotalPending} Icon={TriangleAlert} iconColor='#e8ba30' />

                <CardStatistics label='Monto Total' value={dataTotalSpend?.toFixed(2)} Icon={Package} iconColor='#44a166' />
            
            </div>  
            <div className='border border-gray-300 mt-5 p-4 rounded bg-white flex gap-3 justify-between items-center'>
                            
                <SearchInput handleChangeBuscar={handleChangeBuscar} />

                <Link to={'/products/add'} type="button" className="flex items-center gap-1 text-white cursor-pointer btn-blue font-medium rounded text-xs px-3 py-2.5 w-full max-w-32">
                    <Plus size={17} />
                    Nueva Orden
                </Link>

            </div>

            <div className='mt-4 p-3 rounded border border-gray-300 bg-white'>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm text-gray-600 capitalize bg-gray-50 ">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    N°                                
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Proveedor
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Fecha
                                </th>
                                <th scope="col" className="px-2 py-3 font-medium">
                                    Productos
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium text-right">
                                    Total
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Estado
                                </th>
                                <th scope="col" className="px-6 py-3 font-medium">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {compras?.map((item) => (
                                <tr key={item.id} className="bg-white border-b border-gray-200">
                                    <td className="px-6 py-4">
                                        <span className='font-medium text-gray-600'>
                                            {item.numCompra}
                                        </span> 
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className='text-gray-600'>
                                            {item.proveedor}                                        
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className='text-gray-600 flex gap-2 items-center'>
                                            <Calendar size={16} color="#4d4c4c" />
                                            {item.fecha}
                                        </span>                                         
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className='text-gray-600'>
                                            {item.productos}    
                                        </span>                                         
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className='font-medium text-gray-600'>
                                            ${item.total.toFixed(2)}
                                        </span>                                         
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`${tipoEstado(item.estado)} text-white text-xs font-semibold tracking-wider me-2 px-2.5 py-0.5 rounded-lg`}>
                                            {item.estado}                                        
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className='flex gap-3'>
                                            <button className=' rounded py-2 px-2.5 cursor-pointer btn-edit-hover' 
                                            title='Detalle de la compra'
                                            onClick={() => handleClickDetalle(item.detallesCompras, item)}>
                                                <Eye size={16} color="#0a0a0a" />
                                            </button>
                                            <button className=' rounded py-2 px-2.5 cursor-pointer btn-edit-hover ' 
                                            title='Aprobar compra'
                                            onClick={() => handleClickAprobar(item.id)}>
                                                <CircleCheck size={16} color="#157347" />
                                            </button>
                                            <button className=' rounded py-2 px-2.5 cursor-pointer btn-edit-hover ' 
                                            title='Establecer en pendiente'
                                            onClick={() => handleClickPendiente(item.id)}>
                                                <CircleX size={16} color="#c9cc00" />
                                            </button>
                                            <button className='rounded py-2 px-2.5 cursor-pointer btn-edit-hover ' 
                                            title='Cancelar compra'
                                            onClick={() => handleClickCancelar(item.id)}>
                                                <Trash size={16} color="#ff0000" />
                                            </button>
                                            
                                            
                                        </div>

                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <PaginationBack 
                pagina={pagina}
                recordsPorPagina={recordsPorPagina}
                setPagina={setPagina}
            />
            <ModalDetalle
                setIsOpen={setIsOpen}
                isOpen={isOpen}
                detalleCompra={detalleCompra}
                dataDetalleCompra={dataDetalleCompra}
            />                

        </>
    )
}
