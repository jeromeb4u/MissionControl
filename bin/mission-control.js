import { createServer } from 'https'

// Configure the server with a specific port
const PORT = process.env.PORT || 5000;
const URL = `http://localhost:${PORT}`

// Start the server
createServer((req, res) => {
  res.status(200).json({ message: 'Mission Control Dashboard loaded', code: 'OK' })
})

export default createServer