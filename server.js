







import express from 'express'
const app = express()


app.get('/puki', (req, res) => {  //request
    res.send('Hello Puki') // the answer
})


app.get('/', (req, res) => {  //request
    res.send('Hello Puki!!!!') // the answer
})



app.get('/nono', (req, res) => res.redirect('/'))


const port = 3037
app.listen(port, () =>
    console.log(`Server listening on port http://127.0.0.1:${port}/`)
)
