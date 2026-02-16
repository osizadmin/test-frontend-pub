import { useMutation, useQuery } from 'react-query'
import DataService from '../../../config/DataServices'

const { getRequest, postRequest } = DataService()

export const useFetchCategory = () => {
    return useQuery({
        queryKey: ['fetch-Category'],
        queryFn: () => {
            return getRequest('user/ticket/get-category')
        }
    })
}

export const useCreateTicket = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest('user/ticket/create-support', data);
        },
    })
}

export const useGetTicketHistory = ({ page, size, search, status }) => {
    return useQuery({
        queryKey: ['tickt-history', page, size, search, status],
        queryFn: () => {
            return getRequest(`user/ticket/ticket-history?page=${page}&size=${size}&search=${search}&status=${status}`)

        }
    })
}

export const useSupportTicket = () => {
    return useMutation({
        mutationFn: (data) => {
            return postRequest('user/ticket/create-support', data);
        },

    })
}

export const useGetSingleTicketHistory = ({ id }) => {
    return useQuery({
        queryKey: ['single-detail'],
        queryFn: () => {
            return getRequest(`user/ticket/single-ticket?id=${id}`)
        }
    })
}

