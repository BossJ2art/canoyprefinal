const express  = require('express');
const router = express.Router();

//import models
const { Team } = require('../models/Team')



router.post("/new", async (req, res) => {
 try{
       const Team = req.body;
       await Team.create(Team);
      Team.create(Team);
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
        const teamList = await Team.findALL();
        res.status(200).json(teamList);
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