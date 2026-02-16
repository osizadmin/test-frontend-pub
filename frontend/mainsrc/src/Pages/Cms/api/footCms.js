import { useQuery } from 'react-query'
import DataService from '../../../config/DataServices'
const { getRequest } = DataService()

export const useFetchCms = (type) => {
    return useQuery({
        queryKey: ['fetchCms', type],
        queryFn: () => {
            return getRequest(`cms?type=${type}`)
        }
    })
}
