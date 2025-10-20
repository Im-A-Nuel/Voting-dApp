import Web3 from 'web3'
import abi from './abi.json'

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS
const CHAIN_ID_HEX = import.meta.env.VITE_CHAIN_ID_HEX || '0xaa36a7' // Sepolia

export async function getWeb3AndAccounts() {
  if (!window.ethereum) throw new Error('MetaMask tidak ditemukan')
  // minta akun
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
  const web3 = new Web3(window.ethereum)
  return { web3, accounts }
}

export async function ensureSepolia() {
  const cur = await window.ethereum.request({ method: 'eth_chainId' })
  if (cur.toLowerCase() !== (CHAIN_ID_HEX || '0xaa36a7')) {
    // coba switch chain
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: CHAIN_ID_HEX }]
    })
  }
}

export function getContract(web3) {
  return new web3.eth.Contract(abi, CONTRACT_ADDRESS)
}
