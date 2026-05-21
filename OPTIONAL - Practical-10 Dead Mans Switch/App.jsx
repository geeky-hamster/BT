import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './contract.js';

export default function App() {
  const [wallet, setWallet] = useState(null);
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isBenef, setIsBenef] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  async function connectWallet() {
    if (!window.ethereum) {
      showToast('MetaMask not found. Install it first.', 'error');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      setContract(c);
      setWallet({ address, signer, provider });

      const ownerAddr = await c.owner();
      const benef = await c.isBeneficiary(address);
      setIsOwner(ownerAddr.toLowerCase() === address.toLowerCase());
      setIsBenef(benef);

      showToast(`Connected: ${address.slice(0, 6)}...${address.slice(-4)}`, 'success');
    } catch (err) {
      showToast('Connection failed: ' + err.message, 'error');
    }
  }

  const refreshStatus = useCallback(async () => {
    if (!contract) return;
    try {
      const s = await contract.getStatus();
      setStatus({
        owner: s[0],
        interval: Number(s[1]),
        lastPing: Number(s[2]),
        timeRemaining: Number(s[3]),
        triggered: s[4],
        expired: s[5],
        vaultCount: Number(s[6]),
        started: s[7]
      });
    } catch (err) {
      console.error('Status fetch failed:', err);
    }
  }, [contract]);

  useEffect(() => {
    if (contract) {
      refreshStatus();
      const id = setInterval(refreshStatus, 15000);
      return () => clearInterval(id);
    }
  }, [contract, refreshStatus]);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => { if (accounts.length > 0) connectWallet(); })
        .catch(() => {});
    }
  }, []);

  async function sendHeartbeat() {
    try {
      const tx = await contract.heartbeat();
      await tx.wait();
      showToast('Heartbeat sent! Timer reset.', 'success');
      refreshStatus();
    } catch (err) {
      showToast('Heartbeat failed: ' + err.message, 'error');
    }
  }

  const short = wallet
    ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`
    : null;

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Dead Man's Switch</h1>
        <button
          onClick={connectWallet}
          style={{
            padding: '10px 20px',
            background: wallet ? '#27ae60' : '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 14
          }}
        >
          {wallet ? `Connected: ${short}` : 'Connect MetaMask'}
        </button>
      </header>

      {!wallet ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <h2>Connect your wallet</h2>
          <p>Connect MetaMask to interact with the Dead Man's Switch contract.</p>
          <button
            onClick={connectWallet}
            style={{ padding: '12px 24px', background: '#3498db', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            Connect MetaMask
          </button>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: 24 }}>
            <h3>Heartbeat Controls</h3>
            <button
              onClick={sendHeartbeat}
              disabled={status?.triggered}
              style={{
                padding: '10px 20px',
                background: status?.triggered ? '#95a5a6' : '#2ecc71',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                cursor: status?.triggered ? 'not-allowed' : 'pointer',
                marginRight: 10
              }}
            >
              Send Heartbeat
            </button>
            <button onClick={refreshStatus} style={{ padding: '10px 20px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
              Refresh Status
            </button>
          </div>

          {status && (
            <div style={{ background: '#f8f9fa', borderRadius: 8, padding: 20 }}>
              <h3>Contract Status</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {[
                    ['Started', status.started ? 'Yes' : 'No'],
                    ['Triggered', status.triggered ? 'Yes' : 'No'],
                    ['Expired', status.expired ? 'Yes' : 'No'],
                    ['Time Remaining', `${status.timeRemaining} seconds`],
                    ['Vault Count', status.vaultCount],
                    ['Heartbeat Interval', `${status.interval} seconds`],
                    ['Owner', `${status.owner.slice(0, 6)}...${status.owner.slice(-4)}`],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <td style={{ padding: '8px 12px', borderBottom: '1px solid #eee', fontWeight: 500 }}>{label}</td>
                      <td style={{ padding: '8px 12px', borderBottom: '1px solid #eee' }}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {toast && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20,
          background: toast.type === 'error' ? '#e74c3c' : toast.type === 'success' ? '#27ae60' : '#3498db',
          color: 'white', padding: '12px 24px', borderRadius: 8,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)', zIndex: 1000
        }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
