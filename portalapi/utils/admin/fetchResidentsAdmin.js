const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const fetchResidentsAdmin = async (req, res) => {
  const data = req.body;
  const timestampNow = Date.now();
  const date = new Date(timestampNow);
  const timestampz = date.toISOString();
  let residents = [];

  console.log(data);

  const department = parseInt(data.apartment);
  const building = data.buildingid;

  try {
    const { data: janitor } = await supabase
      .from("janitor")
      .select("id")
      .eq("building_id", building);

    console.log(janitor);

    const { data: apartment } = await supabase
      .from("apartment")
      .select("id, residentname, apartmentnumber, building_id")
      .eq("apartmentnumber", department);
    console.log(apartment);

    if (apartment.length === 0) {
      res.status(404).json({
        message:
          "No se encontraron registros. Por favor, un departamento válido.",
      });
      return;
    }

    for (let i = 0; i < apartment.length; i++) {
      if (apartment[i].building_id === building) {
        selectedApartmentId = apartment[i].id;
        residents.push({
          id: apartment[i].id,
          name: apartment[i].residentname,
        });
        console.log(selectedApartmentId);
      }
    }

    if (residents.length === 0) {
      res.status(404).json({
        message:
          "No se encontraron registros. Por favor, un departamento válido.",
      });
      return;
    }

    const { data: delivery, error } = await supabase.from("delivery").insert([
      {
        admissiondate: timestampz,
        detail: data.detail,
        delivered: false,
        janitor_id: janitor[0].id,
        apartment_id: selectedApartmentId,
        building_id: building,
      },
    ]);
    if (error) throw error;
    res.json({
      residents: residents,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json("Server error");
  }
};

module.exports = fetchResidentsAdmin;
