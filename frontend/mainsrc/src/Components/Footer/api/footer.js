import { useQuery } from 'react-query'
import DataService from '../../../config/DataServices'
const { getRequest } = DataService()

export const useFetchSiteSettings = () => {
    return useQuery({
        queryKey: ['fetchSiteSettings'],
        queryFn: () => {
            return getRequest(`social-media`)
        }
    })
}
export const useWhitePaper = () => {
    return useQuery({
        queryKey: ['white-paper'],
        queryFn: () => {
            return getRequest(`white-paper`)
        }
    })
}
