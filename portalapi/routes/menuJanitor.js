const router = require("express").Router();
const authorization = require("../middleware/authorizationJanitor");
const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

router.get("/", authorization, async (req, res) => {
  try {
    const id = req.user;

    const { data: janitor } = await supabase
      .from("janitor")
      .select("firstname, lastnames, building_id")
      .eq("id", id);

    const { data: building } = await supabase
      .from("building")
      .select("buildingname")
      .eq("id", janitor[0].building_id);

    res.json({
      "name": janitor[0].firstname,
      "lastnames": janitor[0].lastnames,
      "building": building[0].buildingname,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
});

module.exports = router;
