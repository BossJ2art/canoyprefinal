const express  = require('express');
const router = express.Router();

//import models
const { Player } = require('../models/Match')



router.post("/new", async (req, res) => {
 try{
       const Player = req.body;
       await Player.create(Player);
      Player.create(Player);
       res.status(200).send({
        message: "Successfully created",
      })
    } catch (error) {
        req.status(500).send({
            message: "An error occured during adding new category",
            error,
      });
    }

});

router.get("/", async (req, res) =>{
    try {
        const playerList = await Player.findALL();
        res.status(200).json(playerList);
    } catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving Activity data.",
            error,
        });
    }
});

router.put('', (req,res) => {});

router.delete('', (req,res) => {});

module.exports = router;