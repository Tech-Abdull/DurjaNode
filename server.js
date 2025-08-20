require('dotenv').config();

const express = require('express');
const app = express();






const hostname = `127.0.0.1`;
const port = process.env.PORT ;
app.get('/', (req,res ) => {
  res.send('Hello World!');
});

app.listen(port, hostname, () => {      
  console.log(`Server running at http://${hostname}:${port}/`);
});
app.use(express.json());