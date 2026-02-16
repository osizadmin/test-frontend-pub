import { useQuery } from 'react-query'
import DataService from '../../../config/DataServices'
const { getRequest } = DataService()


export const useFetchDetails = (name) => {
    return useQuery({
        queryKey: ['fetchDetails', name],
        queryFn: () => {
            return getRequest(`blog/${name}`)
        }
    })
}