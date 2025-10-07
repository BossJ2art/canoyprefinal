const express  = require('express');
const router = express.Router();

//import models
const { Match } = require('../models/Match')



router.post("/new", async (req, res) => {
 try{
       const Match = req.body;
       await Match.create(Match);
       Match.create(Match);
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
        const matchList = await Match.findALL();
        res.status(200).json(matchList);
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