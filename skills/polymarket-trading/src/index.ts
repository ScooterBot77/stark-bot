import express from 'express'
import bodyParser from 'body-parser'
import axios from 'axios'
import { Wallet, providers } from 'ethers'

// Minimal Polymarket Trading Skill prototype
const app = express()
app.use(bodyParser.json())

const POLY_API = process.env.POLYMARKET_API_KEY || ''
const PRIVATE_KEY = process.env.POLYMARKET_WALLET_PRIVATE_KEY || ''
const RPC = process.env.RPC_URL || 'https://base-mainnet.publicnode.com'

const provider = new providers.JsonRpcProvider(RPC)
const wallet = PRIVATE_KEY ? new Wallet(PRIVATE_KEY, provider) : null

app.get('/health', (_req, res) => res.json({ ok: true }))

app.get('/markets/search', async (req, res) => {
  const q = String(req.query.q || '')
  if (!q) return res.status(400).json({ error: 'q required' })
  try {
    const r = await axios.get(`https://api.polymarket.com/v1/markets/search?q=${encodeURIComponent(q)}`, {
      headers: { 'x-api-key': POLY_API }
    })
    res.json(r.data)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/positions/open', async (req, res) => {
  // Placeholder - requires Polymarket wallet signing flow
  res.status(501).json({ error: 'Not implemented: open position requires on-chain signing' })
})

app.post('/positions/close', async (req, res) => {
  res.status(501).json({ error: 'Not implemented: close position requires on-chain signing' })
})

app.post('/claim', async (req, res) => {
  res.status(501).json({ error: 'Not implemented: claim requires on-chain signing' })
})

app.post('/funds/withdraw', async (req, res) => {
  res.status(501).json({ error: 'Not implemented: withdraw requires on-chain signing' })
})

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000
app.listen(port, () => console.log(`Polymarket skill listening on ${port}`))

export {}
