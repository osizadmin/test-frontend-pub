import { useQuery } from 'react-query'
import DataService from '../../../config/DataServices'
const { getRequest } = DataService()



export const useFetchBlog = () => {
    return useQuery({
        queryKey: ['fetchBlog'],
        queryFn: () => {
            return getRequest(`getBlogs`)
        }
    })
}
