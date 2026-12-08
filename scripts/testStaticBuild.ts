import express from 'express'
const app = express()
app.use('/relative', express.static('build'))
app.listen(3000, () => console.log('Server running, http://localhost:3000/relative/'))
