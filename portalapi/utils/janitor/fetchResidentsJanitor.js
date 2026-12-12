const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const fetchResidentsJanitor = async (req, res) => {
  const data = req.body;
  const user = req.user;
  const timestampNow = Date.now();
  const date = new Date(timestampNow);
  const timestampz = date.toISOString();
  let residents = [];

  console.log(data);

  const department = parseInt(data.apartment);

  const { data: building } = await supabase
    .from("janitor")
    .select("building_id")
    .eq("id", user);

  selectedBuildingId = building[0].building_id;

  if (building.length === 0) {
    res.status(404).json({
      message:
        "No se encontraron registros. Por favor, ingrese un nombre y apellido válidos.",
    });
    return;
  }

  const { data: apartment } = await supabase
    .from("apartment")
    .select("id, residentname, apartmentnumber, building_id")
    .eq("apartmentnumber", department);

  if (apartment.length === 0) {
    res.status(404).json({
      message:
        "No se encontraron registros. Por favor, ingrese un nombre y apellido válidos.",
    });
    return;
  }

  for (let i = 0; i < apartment.length; i++) {
    if (apartment[i].building_id === building[0].building_id) {
      selectedApartmentId = apartment[i].id;
      residents.push({
        id: apartment[i].id,
        name: apartment[i].residentname,
      });
      console.log(selectedApartmentId);
    }
  }
  console.log(residents);
  console.log(building);

  try {
    const { data: delivery, error } = await supabase.from("delivery").insert([
      {
        admissiondate: timestampz,
        detail: data.detail,
        delivered: false,
        janitor_id: user,
        apartment_id: selectedApartmentId,
        building_id: selectedBuildingId,
      },
    ]);
    if (error) throw error;
    res.json({
      residents: residents,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = fetchResidentsJanitor;
