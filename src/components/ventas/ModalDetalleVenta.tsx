import { ReceiptText } from "lucide-react";
import type { detallesVentas } from "../../types";
import { useEffect, useState } from "react";
import { tr } from "zod/v4/locales";

type ModalClientsProps = {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  detallesVenta: detallesVentas[]
}

export default function ModalDetalleVenta({isOpen, setIsOpen, detallesVenta}: ModalClientsProps) {
  const [detalleVenta, setDetalleVenta] = useState<detallesVentas[]>([])

  useEffect(() => {
     
    if (detallesVenta.length > 0 ) {
      console.log("use effect modal detalle venta");
      console.log(detallesVenta);
      
      setDetalleVenta(detalleVenta)
    }
      

  }, [detallesVenta])

  const handleClickBackdrop = () => {
    setIsOpen(false)
    
  }
  
  const subtotal = detallesVenta.reduce((acum, num) => {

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
                <p className="font-medium text-gray-700">Detalle de V-001248</p>
              </div>
              
              <div className=" flex justify-between bg-[#e7ecf0] py-3 px-5 mb-5 mt-3">
                <div>
                  <span className="text-sm text-gray-500 font-medium">Fecha</span>
                  <p className="text-sm text-gray-700 font-medium">12 sep 2026, 18:42 h</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 font-medium">Cliente</span>
                  <p className="text-sm text-gray-700 font-medium">Cliente general</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 font-medium">Cajero</span>
                  <p className="text-sm text-gray-700 font-medium">Maria Garcia</p>
                </div>
              </div>

              <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                <thead className="text-sm text-gray-600  capitalize bg-gray-50">
                  <tr className="">
                    <th scope="col" className="pl-2 text-left py-3 font-medium">
                      Producto
                    </th>
                    <th scope="col" className="px-6  py-3 font-medium">
                      Cantidad
                    </th>
                    <th scope="col" className="px-6  py-3 font-medium">
                      Precio
                    </th>
                    <th scope="col" className="pr-3 text-right py-3 font-medium">
                      Importe
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detallesVenta.map((item) => (
                    <tr className="bg-white border-b border-gray-200">
                      <td className="pl-2 py-4">
                        <span className='text-gray-600'>

                          {item.producto}                                        
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className='text-gray-600'>

                          {item.cantidad}                                        
                        </span>
                      </td>  
                      <td className="px-6 py-4">
                        <span className='text-gray-600'>

                          ${item.precio.toFixed(2)}                                        
                        </span>
                      </td>
                      <td className="text-right pr-3 py-4">
                        <span className='text-gray-600'>

                          ${item.total.toFixed(2)}                                        
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              <div className=" p-2 mt-2 flex flex-col items-end border-b-2 border-gray-200 px-0.5 pb-1">
                <div className="flex justify-between w-full max-w-64 border-t-2 border-gray-200 px-0.5 pt-1">
                  <p className="font-normal text-sm text-gray-600">Subtotal</p>
                  <span className="font-normal text-sm text-gray-700">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-full max-w-64 mt-1.5 border-b-2 border-gray-200 px-0.5 pb-1">
                  <p className="font-normal text-sm text-gray-600">Descuento</p>
                  <span className="font-normal text-sm text-gray-700">-$0.00</span>
                </div>
                
                <div className="flex justify-between w-full max-w-64 mt-1.5 px-0.5">
                  <p className="font-medium text-lg text-gray-600">Total</p>
                  <span className="font-medium text-lg text-gray-700">${subtotal.toFixed(2)}</span>
                </div>

              </div>
              <div className="p-2 mt-5 flex justify-end" >
                <button className='border border-gray-300 rounded py-2 px-2 cursor-pointer btn-edit-hover bg-gray-100 text-gray-800 font-medium text-xs w-24'
                onClick={() => handleClickBackdrop()}>
                  Cerrar
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    
    
    </>
  )
}
