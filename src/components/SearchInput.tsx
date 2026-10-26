import { Search } from 'lucide-react'
import React from 'react'

type SearchInputProps = {
    handleChangeBuscar: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function SearchInput({ handleChangeBuscar } : SearchInputProps) {
    
    return (
        <>
            <form className="w-full max-w-full">   
                <div className="relative">

                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <Search size={16} color='#6c7c93' />
                    </div>

                    <input type="search" id="default-search" className="block w-full p-3 ps-10 text-sm border border-gray-300 rounded-md py-2.5 focus:border-[#4573a1] focus:border-2 outline-none" placeholder="Buscar por nombre o por codigo de barras..." onChange={handleChangeBuscar} />
                
                </div>
            </form>
        </>
    )
}
