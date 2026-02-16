import { useMutation } from 'react-query'
import DataService from '../../../config/DataServices'


const { postRequest } = DataService()

export const useContactForm = () => {
    return useMutation({
        mutationFn: (data) => {
            return postRequest('user/contact-us', data);
        },

    })
}