const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const checkDelivery = async (req, res) => {
  try {
    const data = req.body;

    const { delivery } = await supabase
      .from("delivery")
      .update({ delivered: true })
      .eq("id", data.id);

      console.log("entregado")
    res.status(200).json("Correctly changed");
    
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = checkDelivery;
