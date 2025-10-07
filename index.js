const express = require('express')
const app = express()
const port = 3005

const db = require('./models');

const matchRouter = require('./routes/match')
const playerRouter = require('./routes/player')
const teamRouter = require('./routes/team')


app.use(express.json());


app.use("/api/match", matchRouter),
app.use("/api/player", playerRouter),
app.use("/api/team", teamRouter),

  app.get("/",(req, res) => {
    res.send("cya ra");
  });

app.get('/', (req, res) => {
  res.send('Hello World!')
})


 db.sequelize.sync()
 .then(() => { 
       console.log 
  app.listen(port, () => 
    console.log(`Server Running at http://localhost:${port}`)
  );
});