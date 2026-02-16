export function getProvider() {
    if (!window.ethereum) return;

    let provider = null;
    const walletType = sessionStorage.getItem('type');

    if (walletType === 'trustWallet') {
        if (window.trustwallet) {
            provider = window.trustwallet;
        }
    } 
    else if (walletType === 'metaMask') {
        if (window.ethereum.providers) {
            provider = window.ethereum.providers.find(
                (provider) => provider.isMetaMask
            );
        } else {
            provider = window.ethereum.isMetaMask ? window.ethereum : null;
        }
    }

    return provider;
}