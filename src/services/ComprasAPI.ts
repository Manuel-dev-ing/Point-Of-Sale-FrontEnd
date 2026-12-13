import { isAxiosError } from "axios";
import api from "../lib/axios";
import { comprasSchema, type Compra, type numberFormData } from "../types";


export async function getPurchases(pagina : number, recordsPorPagina : number){

    try {
        
        const response = await api('/compras', {
            params: {pagina, recordsPorPagina}
        });
        
        const totalRegistros = Number(response.headers['cantidad-total-registros'])
        localStorage.setItem('totalRegistros', JSON.stringify(totalRegistros))

        const resultado = comprasSchema.safeParse(response.data)
    

        if (resultado.success) {
            return resultado.data
        }

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
            
        }
    }

}

export async function totalCompras() {

    try {
        const response = await api.get('/compras/totalCompras')
        
        const total = response.data
        
        return total


    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}

export async function totalPending() {

    try {
       
        const response = await api.get('/compras/totalPending')
        
        const total = response.data
        
        return total


    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}


export async function totalSpend() {

    try {
        const response = await api.get('/compras/totalSpend')
        
        const total = response.data
        
        return total

    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}


export async function createCompra(compra : Compra) {

    try {
        
        await api.post('/compras', compra) 

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.errors);
            
        }
    }
}

export async function pendienteCompra(id:numberFormData) {

    try {
        const response = await api.post('/compras/pendienteCompra', id)
        console.log(response);        

    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}

export async function aprobarCompra(id:numberFormData) {

    try {
        
        const response = await api.post('/compras/recibirCompras', id)
        console.log(response);        

    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}

export async function cancelarCompra(id:numberFormData) {

    try {
        const response = await api.post('/compras/cancelCompra', id)

    } catch (error) {
        if (isAxiosError(error) && error.response ) {
            throw new Error(error.response.data.errors);
        }
    }
}



