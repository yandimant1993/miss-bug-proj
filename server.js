


import express from 'express'
import { bugsService } from './services/bugs-service.js'
const app = express()

app.use(express.static('public')) // השרת שולח קובץ לדפדפן כדי שהמשתמש יראה אותו


// since we send the request to the server,the server sending a request to the service bringing from there the data(for now) 
// and returns it to the browser
app.get('/api/bug', (req, res) => {
    bugsService.query()
        .then((bugs => res.send(bugs))) // res.send , send it to the browser
        .catch(err => console.log('err', err))
})

app.get('/api/bug/save', (req, res) => {
    const bugToSave = {
        _id: req.query.id,
        title: req.query.title,
        description: req.query.description,
        severity: req.query.severity,
        createdAt: req.query.createdAt
    }
    bugsService.save(bugToSave)
    .then(savedBug => res.send(savedBug))
})

app.get('/api/bug/:bugId/remove', (req, res) => {
    const { bugId } = req.params // req.params is object sent as a data to the server with the request and get the id from the url 
    bugsService.remove(bugId)
        .then(bug => res.send('bug removed!'))
        .catch(err => console.log('err', err))
})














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
