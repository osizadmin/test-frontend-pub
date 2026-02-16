import { useMutation, useQuery } from 'react-query'
import DataService from '../../../config/DataServices'

const { getRequest, postRequest } = DataService()


export const useBuyToken = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/buy-token", { ...data })
        },

    })
}


export const useIcoHistory = ({ page, size, search }) => {

    return useQuery({
        queryKey: ["ico-History", page, size, search],
        queryFn: () => {
            return getRequest(`user/transaction-history?page=${page}&size=${size}&search=${search}`)
        },
    })
}


export const useBalanceCheck = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/check-balance", { ...data })
        },

    })
}

export const useGetSignature = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/bzoqepzuw", { ...data })
        }
    })
}

export const useGetSwagPrice = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/getSwagPrice", { ...data })
        }
    })
}

export const useGetfee = () => {
    return useQuery({
        queryKey: ["get-fees"],
        queryFn: () => {
            return getRequest(`user/get-fee`)
        },
    })
}