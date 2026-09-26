import { Package, type LucideIcon } from 'lucide-react'
import React from 'react'

type CardStatisticsProps = {
    label: string
    value: number | string | undefined
    Icon?: LucideIcon
    iconColor?: string
    variant?: string
    className?: string | undefined 
}   

export default function CardStatistics({label, value, Icon, iconColor, variant = "w-80", className} : CardStatisticsProps) {

    const baseStyles = "flex items-center gap-4 border border-gray-300 p-3 bg-white mt-4 rounded"
    const styles = className ? className : baseStyles
  
    
    return (
        <>
            <div className={`${styles} ${variant}`}>
                {/* <Package size={20} color='#4573a1' /> */}
                {Icon && (
                    <div className='p-2.5 rounded bg-[#e0e6eb] '>
                        <Icon size={20} color={iconColor} />
                         
                    </div>
                )}
                
                <div className='flex flex-col'>
                    <p className='text-gray-700 text-sm font-normal'>{label}</p>
                    <span className='font-bold text-2xl text-gray-800'>{ value }</span>
                </div>

            </div>

        </>
    )
}




