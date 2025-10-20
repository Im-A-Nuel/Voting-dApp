import { useEffect, useMemo, useRef, useState } from "react"
import { ethers } from "ethers"
import "./style.css"

// ====== KONFIGURASI ======
const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  "0x749f3acaeb831b07d1a10dfdac3d2c8af4edbd89" 

const CHAIN_ID_DEC = 11155111 // Sepolia
const CHAIN_ID_HEX = "0xaa36a7"

const ABI = [
  {"inputs":[{"internalType":"string","name":"_candidate","type":"string"}],"name":"vote","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"string","name":"_candidate","type":"string"}],"name":"getVotes","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"string","name":"","type":"string"}],"name":"votes","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"","type":"address"}],"name":"hasVoted","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"}
]

// ====== KOMPONEN ======
export default function App() {
  const [account, setAccount] = useState("")
  const [chainId, setChainId] = useState("")
  const [connecting, setConnecting] = useState(false)

  const [candidateVote, setCandidateVote] = useState("")
  const [candidateQuery, setCandidateQuery] = useState("")
  const [votesOut, setVotesOut] = useState("-")
  const [hasVoted, setHasVoted] = useState("-")
  const [txStatus, setTxStatus] = useState("")

  const providerRef = useRef(null)
  const signerRef = useRef(null)
  const contractRef = useRef(null)

  const etherscanTx = useMemo(
    () => (hash) => `https://sepolia.etherscan.io/tx/${hash}`,
    []
  )
  const etherscanAddress = useMemo(
    () => (addr) => `https://sepolia.etherscan.io/address/${addr}`,
    []
  )

  // listener metamask
  useEffect(() => {
    if (!window.ethereum) return
    const onAcc = (accs) => setAccount(accs?.[0] || "")
    const onChain = (cid) => {
      setChainId(parseInt(cid, 16))
      // reset status
      setTxStatus("")
      setVotesOut("-")
      setHasVoted("-")
    }
    window.ethereum.on("accountsChanged", onAcc)
    window.ethereum.on("chainChanged", onChain)
    return () => {
      window.ethereum.removeListener("accountsChanged", onAcc)
      window.ethereum.removeListener("chainChanged", onChain)
    }
  }, [])

  async function connect() {
    if (!window.ethereum) {
      alert("MetaMask tidak ditemukan. Install dulu ya.")
      return
    }
    try {
      setConnecting(true)

      // minta akun
      const accs = await window.ethereum.request({ method: "eth_requestAccounts" })
      setAccount(accs[0] || "")

      // provider & signer
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      providerRef.current = provider
      signerRef.current = signer

      // chain
      const net = await provider.getNetwork()
      setChainId(Number(net.chainId))

      // kontrak
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
      contractRef.current = contract
    } catch (e) {
      console.error(e)
      alert(e?.message || e)
    } finally {
      setConnecting(false)
    }
  }

  async function switchToSepolia() {
    if (!window.ethereum) return
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: CHAIN_ID_HEX }]
      })
    } catch (e) {
      // jika chain belum ada di wallet, coba add
      if (e?.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [{
            chainId: CHAIN_ID_HEX,
            chainName: "Sepolia",
            rpcUrls: ["https://rpc.sepolia.org"],
            nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
            blockExplorerUrls: ["https://sepolia.etherscan.io"]
          }]
        })
      } else {
        alert(e?.message || e)
      }
    }
  }

  async function doVote() {
    const name = candidateVote.trim()
    if (!name) return alert("Isi nama kandidat terlebih dulu.")
    if (!contractRef.current) return alert("Belum terhubung wallet.")

    setTxStatus("Mengirim transaksi…")
    try {
      const tx = await contractRef.current.vote(name)
      setTxStatus(`Mengirim… txHash: ${tx.hash}`)
      const rc = await tx.wait()
      setTxStatus(
        `Berhasil! block: ${rc.blockNumber} | tx: ${tx.hash} — ` +
        `Lihat di Etherscan: ${etherscanTx(tx.hash)}`
      )
    } catch (e) {
      setTxStatus(`Gagal: ${e?.reason || e?.message || e}`)
    }
  }

  async function readData() {
    const name = candidateQuery.trim()
    if (!name) return alert("Isi nama kandidat.")
    if (!contractRef.current || !signerRef.current) return alert("Belum terhubung wallet.")

    try {
      const count = await contractRef.current.getVotes(name)
      setVotesOut(String(count))
      const addr = await signerRef.current.getAddress()
      const voted = await contractRef.current.hasVoted(addr)
      setHasVoted(voted ? "Ya" : "Belum")
    } catch (e) {
      alert(e?.reason || e?.message || e)
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <h1>Voting dApp</h1>
        <p>
          Aplikasi voting berbasis blockchain untuk mendukung pemilihan kandidat secara transparan, cepat, dan aman.
          Hubungkan dompet MetaMask Anda lalu kirim atau cek suara secara langsung.
        </p>

        <div className="status-grid">
          <button onClick={connect} disabled={connecting}>
            {connecting ? "Menyambungkan…" : "Hubungkan Wallet"}
          </button>

          <div className="status-card">
            <span className="status-label">Akun aktif</span>
            <p id="acct" className="status-value">
              {account ? (
                <a href={etherscanAddress(account)} target="_blank" rel="noreferrer" style={{color:"#fff", textDecoration:"underline"}}>
                  {account}
                </a>
              ) : "Belum terhubung"}
            </p>
          </div>

          <div className="status-card">
            <span className="status-label">Jaringan</span>
            <p id="net" className="status-value">
              {chainId ? `chainId=${chainId}` : "Menunggu koneksi"}
            </p>
            {chainId && chainId !== CHAIN_ID_DEC && (
              <div style={{marginTop:8}}>
                <button onClick={switchToSepolia}>Switch to Sepolia</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="card" aria-labelledby="vote-card-title">
          <div>
            <h3 id="vote-card-title">Vote Pilihan anda</h3>
            <p>Masukkan nama kandidat persis seperti yang terdaftar pada smart contract, lalu Vote Pilihan Anda.</p>
          </div>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Nama kandidat, mis. Nuel"
              value={candidateVote}
              onChange={(e)=>setCandidateVote(e.target.value)}
              autoComplete="off"
            />
            <button onClick={doVote} disabled={!account}>Vote Pilihan anda</button>
          </div>

          <div className="status-toast" role="status" aria-live="polite">
            {txStatus ? (
              <>
                {txStatus}{" "}
                {txStatus.includes("tx:") && (
                  <a
                    href={etherscanAddress(CONTRACT_ADDRESS)}
                    target="_blank"
                    rel="noreferrer"
                    style={{textDecoration:"underline"}}
                  >
                    (Contract)
                  </a>
                )}
              </>
            ) : null}
          </div>
        </section>

        <section className="card" aria-labelledby="result-card-title">
          <div>
            <h3 id="result-card-title">Cek Perolehan Suara</h3>
            <p>Periksa total suara dan status pemungutan suara Anda untuk kandidat tertentu.</p>
          </div>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Nama kandidat"
              value={candidateQuery}
              onChange={(e)=>setCandidateQuery(e.target.value)}
              autoComplete="off"
            />
            <button onClick={readData} disabled={!account}>Lihat Hasil</button>
          </div>

          <div className="floating-data">
            <span>Hasil sementara: <strong id="votesOut">{votesOut}</strong></span>
            <span>Status pemilih: <strong id="hasVotedOut">{hasVoted}</strong></span>
          </div>
        </section>
      </main>

      <footer>
        <p>
          Pastikan berada di jaringan Sepolia (chainId 11155111). Kontrak:{" "}
          <a href={etherscanAddress(CONTRACT_ADDRESS)} target="_blank" rel="noreferrer">
            {CONTRACT_ADDRESS}
          </a>
        </p>
      </footer>
    </div>
  )
}
