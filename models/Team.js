const Match = require("./Match");

module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define('Team', {
  
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },  
  });

 Team.associate = (models) => {
    Team.hasMany(models.Player);
    Team.hasMany(models.Match, {
      foregforiegnKey: "home_team_id",
    });
    Team.hasMany(models.Match, {
      foregforiegnKey: "away_team_id",
    })
    Team.hasMany(models.Match, {
      foregforiegnKey: "winner_id",
    })
  };

  return Match;
};
