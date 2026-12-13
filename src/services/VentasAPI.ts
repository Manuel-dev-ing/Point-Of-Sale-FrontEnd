import { isAxiosError } from "axios";
import { ventasSchema, type Venta } from "../types";
import api from "../lib/axios";


export async function getSales(pagina : number, recordsPorPagina : number){

    try {
        
        const response = await api('/ventas/getSales', {
            params: {pagina, recordsPorPagina}
        });
        
        const totalRegistros = Number(response.headers['cantidad-total-registros'])
        localStorage.setItem('totalRegistros', JSON.stringify(totalRegistros))

        const resultado = ventasSchema.safeParse(response.data)
        

        if (resultado.success) {
            return resultado.data
        }

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
            
        }
    }

}


export async function totalVentas() {

    try {
        const response = await api.get('/ventas/totalVentas')
        const total = response.data + 1
        
        return total


    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}

export async function create_venta(venta : Venta) {
    console.log(venta);

    try {
        const response = await api.post('/ventas', venta)
        console.log(response);
    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}

