const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const frequentVehicles = async (req, res) => {
  try {
    const data = req.body;
    const visitsRut = data.rut;
    const parking = data.parking;
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();
    
    const { data: visits } = await supabase
      .from("visits")
      .select("id, is_frequent")
      .eq("visitrun", visitsRut);

    const visitsId = visits[0].id;
    let isFrequent = visits[0].is_frequent;

    if (isFrequent) {
      const { data: vehicles } = await supabase
        .from("vehicles")
        .update({
          ingreso: timestampz,
          parkingslot: parking,
        })
        .eq("visits_id", visitsId);

      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = frequentVehicles;
