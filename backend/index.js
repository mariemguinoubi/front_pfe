const express= require('express');

const app=express();
const port = 3000;

app.use(express.json())
const cors = require("cors");
var corsOptions = {
  origin: "*"
};
app.use(cors(corsOptions))

app.listen(port,()=>{
    console.log(`App listening at http://localhost:${port}`);
  })

  