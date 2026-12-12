const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const vehicleSettings = async (req, res) => {
    try {
        const data = req.body;
    
        const building = data.building;
        const maxParkingTime = data.maxParkingTime;
        const warningTime = data.warningTime;
    
        console.log(building);
        console.log(maxParkingTime);
    
        const { data: parkingtime } = await supabase.from("parkingtime").upsert({
          parkinglimit: maxParkingTime,
          building_id: building,
          warningtime: warningTime,
        });
    
        res.status(200).json("Updated correctly.");
      } catch (error) {
        console.log(error.message);
        res.status(500).json("Server error");
      }
};

module.exports = vehicleSettings;
