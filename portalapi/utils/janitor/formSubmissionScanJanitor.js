const { createClient } = require("@supabase/supabase-js");
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
const temporaryStore = require("../temporaryStore");

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const formSubmissionScanJanitor = async (req, res) => {
  const data = req.body;
  const user = req.user;
  const timestampNow = Date.now();
  const date = new Date(timestampNow);
  let timestampz = date.toISOString();

  if (req.body.forceError) {
    timestampz = null
  }

  const imageData = temporaryStore.get(user);
  if (!imageData) {
    return res.status(400).json({ message: "No image data found" });
  }

  const completeData = {
    ...imageData,
    ...data,
  };

  temporaryStore.remove(user);

  const department = parseInt(completeData.department);

  const { data: janitor } = await supabase
    .from("janitor")
    .select("building_id")
    .eq("id", user);

  const { data: apartment } = await supabase
    .from("apartment")
    .select("id, apartmentnumber, building_id")
    .eq("apartmentnumber", department);

  if (apartment.length === 0) {
    res
      .status(404)
      .json({
        message:
          "No se encontraron registros. Por favor, ingrese un departamento válido.",
      });
    return;
  }

  for (let i = 0; i < apartment.length; i++) {
    if (apartment[i].building_id === janitor[0].building_id) {
      selectedBuildingId = apartment[i].building_id;
      selectedApartmentId = apartment[i].id;
      console.log(selectedApartmentId);
    }
  }

  try {
    const { data: visits, error } = await supabase.from("visits").insert([
      {
        visitnames: completeData.names,
        visitlastnames: completeData.lastnames,
        visitrun: completeData.run,
        visitsbirthdate: completeData.birthdate,
        is_frequent: false,
        visitentry: timestampz,
        janitor_id: user,
        apartment_id: selectedApartmentId,
      },
    ]);

    if (error) throw error;
  } catch (err) {
    return res.status(500).json("Error inserting data");
  }
  res.json("Data submitted");
};

module.exports = formSubmissionScanJanitor;
