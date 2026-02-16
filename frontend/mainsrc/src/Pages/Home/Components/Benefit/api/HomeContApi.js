import { useQuery } from 'react-query'
import DataService from '../../../../../config/DataServices'
const { getRequest } = DataService()

export const useFetchCms = (type) => {
    return useQuery({
        queryKey: ['fetchCms', type],
        queryFn: () => {
            return getRequest(`cms?type=${type}`)
        }
    })
}

export const useFetchFaq = (type) => {
    return useQuery({
        queryKey: ['fetchFaq', type],
        queryFn: () => {
            return getRequest(`faq?type=${type}`)
        }
    })
}

export const useFetchSiteSettings = () => {
    return useQuery({
        queryKey: ['fetchSiteSettings'],
        queryFn: () => {
            return getRequest(`social-media`)
        }
    })

}

export const useTokenDetails = () => {
    return useQuery({
        queryKey: ['token-details'],
        queryFn: () => {
            return getRequest(`token-details`)
        }
    })
}

export const useHomeContents = () => {
    return useQuery({
        queryKey: ['home-cont'],
        queryFn: () => {
            return getRequest(`home-contents`)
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


export const useTokenomics = () => {
    return useQuery({
        queryKey: ['tokenomics'],
        queryFn: () => {
            return getRequest(`tokenomics`)
        }
    })
}

export const useGetCategory = () => {
    return useQuery({
        queryKey: ['get-category'],
        queryFn: () => {
            return getRequest(`roadmap-category`)
        }
    })
}


export const useGetRoadmap = () => {
    return useQuery({
        queryKey: ['getRoadmap'],
        queryFn: () => {
            return getRequest(`roadmap`)
        }
    })
}

export const useGetGoldPrice = () => {
    return useQuery({
        queryKey: ['getSwagGold'],
        queryFn: () => {
            return getRequest(`swaggold-price`)
        }
    })
}

