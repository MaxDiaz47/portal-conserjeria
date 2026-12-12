const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const deleteParking= async (req, res) => {
  try {
    const data = req.body;
    const id = data.id;

    const { data: vehicles, error: vehiclesError } = await supabase
      .from("vehicles")
      .delete()
      .eq("id", id);

    if (vehiclesError) {
      return res
        .status(404)
        .json("No parking slots found for these apartments");
    }
    res.status(200).json("Parking deleted successfully");
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = deleteParking;
