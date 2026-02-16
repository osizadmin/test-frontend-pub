import { configureChains, createConfig } from 'wagmi'
import { MetaMaskConnector } from 'wagmi/connectors/metaMask'
import { TrustWalletConnector } from '@pancakeswap/wagmi/connectors/trustWallet';
import { hoodi } from 'viem/chains';
import { PUBLIC_NODES } from './chain';
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc'

export const CHAINS = [hoodi]

const mostNodesConfig = Object.values(PUBLIC_NODES).reduce((prev, cur) => {
	return cur.length > prev ? cur.length : prev
}, 0)

export const { chains, publicClient } = configureChains(
	CHAINS,
	Array.from({ length: mostNodesConfig })
		.map((_, i) => i)
		.map((i) => {
			return jsonRpcProvider({
				rpc: (chain) => {
					return PUBLIC_NODES[chain.id]?.[i]
						? {
							http: PUBLIC_NODES[chain.id][i]
						}
						: null
				}
			})
		})
)

export const metaMaskConnector = new MetaMaskConnector({
	chains,
	options: {
		shimDisconnect: true,
	}
})


export const trustWalletConnector = new TrustWalletConnector({
	chains,
	options: {
		name: "trustwallet",
		shimDisconnect: true,
		getProvider: () =>
			typeof window !== "undefined" ? window.trustwallet : undefined
	},
})


export const wagmiConfig = createConfig({
	autoConnect: true,
	chains,
	publicClient,
	connectors: [metaMaskConnector, trustWalletConnector]
})