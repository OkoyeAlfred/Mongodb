const footballmodel = require('../models/footballModel')

exports.createTeam = async (req,res) => {
    try {
        const{playername,jerseynumber,position,wing,isReserve} = req.body
        const totalPlayers = await footballmodel.countDocuments();

        if (totalPlayers >= 14) {
            return res.status(400).json({
                message:'Team already has 14 players (11 starters,3 reserve)',
            })

            if (isReserve) {
                const reserveCount = await footballmodel.countDocuments({isReserve: true})
                if (reserveCount >=3) {
                    return res.status(400).json({
                        error:'Only 3 reserves are allowed'
                    });
                }else{
                    const starterCount = await footballmodel.countDocuments({isReserve: false})
                }
            if (starterCount >= 11) {
                return res.status(400).json({
                    message:'only 11 starters are allowed'
                })
            }
            const newPlayer = await footballmodel.create({
                playername,jerseynumber,position,wing,isReserve
            });
            res.status(201).json(newPlayer)
            }
        }
    } catch (error) {
        res.status(500).json({
            message:'Internal server error',
            error:error.message
        }) 
    }
}
exports.getAllTeam = async (req,res) => {
    try {
     const team = await footballmodel.find();
     res.status(200).json(team);   
    } catch (error) {
        res.status(500).json({
            message:'Internal server error',
            error:error.message
        });
    }
};

exports.getPlayerById = async (req,res) => {
    try {
        const player = await footballmodel.findById(req.params.id);
        if(!player) {
            return res.status(404).json({
                message:'player not found'
            });
        }else{
            res.status(200).json(player);
        }
    } catch (error) {
        res.status(500).json({
            message:'internal server error',
            error:error.message
        });
    }
};

exports.updatePlayer = async (req,res) => {
    try {
      const {playername,jerseynumber,position,wing,isReserve} = req.body
      
      const updatePlayer = await footballmodel.findByIdAndUpdate(
        req.params.id,
        {playername,jerseynumber,position,wing,isReserve},
        {new:true, runValidators:true}
      );
      if (!updatePlayer) {
        return res.status(404).json({
            message:'Player not found'
        });
      }else{
        res.status(200).json(updatePlayer);
      }
    } catch (error) {
        res.status(500).json({
            message:'Internal server error',
            error:error.message
        })
    }
}

exports.deletePlayer = async (req,res) => {
   try {
    const deletedPlayer = await footballmodel.findByIdAndDelete(req.params.id);
    if (!deletedPlayer) {
        return res.status(404).json({
            message:'Player not found'
        })
    }else{
       res.status(200).json({
        message:'Player deleted successfully'
       })
    }
    
   } catch (error) {
     res.status(500).json({
            message:'Internal server error',
            error:error.message
        })
   } 
}