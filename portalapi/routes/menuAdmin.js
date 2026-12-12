const router = require("express").Router();
const authorizationAdmin = require("../middleware/authorizationAdmin");
const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

router.get("/admin-building", authorizationAdmin, async (req, res) => {
  try {
    const user = req.user
    
    const { data: building, error } = await supabase
      .from("building")
      .select("address, buildingname, id")
      .eq("admin_id", user);

    if (error) {
      throw new Error(error.message);
    }

    res.json(building || []); 
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
});

module.exports = router;
