import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Express backend is running' })
})

app.listen(PORT, (err) => {
  if (err) {
    console.error(err)
  }
  console.info(`Server started on port ${PORT}.`)
})