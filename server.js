import express from 'express'

const app = express()

app.get('/', (req, res) => {
    res.send("Server is now running")
})

app.listen(3000, () => {
    console.log("Server is now running at port 3000")
})