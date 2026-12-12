const { createClient } = require("@supabase/supabase-js");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const form_submission_manual = async (req, res) => {
  const data = req.body;
  const timestampNow = Date.now();
  const date = new Date(timestampNow);
  const timestampz = date.toISOString();
  let isFrequent = false;

  const department = parseInt(data.apartment);
  const building = data.buildingid;

  const { data: janitor } = await supabase
    .from("janitor")
    .select("id")
    .eq("building_id", building);

  const { data: apartment } = await supabase
    .from("apartment")
    .select("id, apartmentnumber, building_id")
    .eq("apartmentnumber", department);

  if (apartment === null) {
    res.status(404).json({
      message: "No se encontraron registros. Por favor, apartamentos válidos.",
    });
    return;
  }

  for (let i = 0; i < apartment.length; i++) {
    if (apartment[i].building_id === building) {
      selectedBuildingId = apartment[i].building_id;
      selectedApartmentId = apartment[i].id;
    }
  }

  const { data: visits } = await supabase
    .from("visits")
    .select("is_frequent")
    .eq("visitrun", data.rut);

  if (!visits || visits.length === 0) {
    isFrequent = false;
  } else if (visits[0].is_frequent === false) {
    isFrequent = false;
  } else {
    isFrequent = true;
  }

  try {
    if (!isFrequent) {
      const { data: visits, error } = await supabase.from("visits").insert([
        {
          visitnames: data.names,
          visitlastnames: data.lastNames,
          visitrun: data.rut,
          visitsbirthdate: data.birthday,
          is_frequent: false,
          visitentry: timestampz,
          janitor_id: janitor[0].id,
          apartment_id: selectedApartmentId,
        },
      ]);
      if (error) throw error;
    }
  } catch (err) {
    return res.status(500).json("Error inserting data");
  }
  res.json(isFrequent);
};
module.exports = form_submission_manual;
