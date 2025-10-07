module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define("Match", {
    
    schedule_date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
 home_score: {
      type: DataTypes.INT,  
      allowNull: false,
    },
    away_score: {
      type: DataTypes.INT,
      allowNull: false,
    }
  }, {
    
  });

 Match.associate = models => {
   Match.hasMany(models.Team);
  };

  return Match;
};
