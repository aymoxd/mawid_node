const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/ e', (req, res)=> {
    res.send('this is the page me');
})



app.listen(port, () => {
  console.log(`mawid app listening on port ${port}`)
})