import { useMutation } from 'react-query'
import DataService from '../../../config/DataServices'

const { postRequest } = DataService()

export const useConnectwallet = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/connect-wallet", { ...data })
        },

    })
}

export const useLogoutwallet = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/logout", { ...data })
        },
    })
}

export const useLoginget = () => {
    return useMutation({
        mutationFn: data => {
            return postRequest("user/login-status", { ...data })
        },
    })
}
