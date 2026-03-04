const express = require('express');
const app = express();


app.get('/', (req, res) => {
  res.send('you are the BEST!')
});
const port = 8080
app.listen(process.env.port || port);
console.log('web server is listening at port' + (process.env.port || port));
