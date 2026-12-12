const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const notFrequentVehiclesAdmin = async (req, res) => {
  try {
    const data = req.body;
    const building = data.building;
    const rut = data.rut;
    const parking = data.parking;
    const plate = data.plate;
    const name = data.name;
    const lastname = data.lastname;
    const birthdate = data.birthdate;
    const apartment = parseInt(data.apartmentnumber);
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();

    const { data: janitor, error: janitorError } = await supabase
      .from("janitor")
      .select("id")
      .eq("building_id", building);

    const janitorId = janitor[0].id;

    if (janitorError || !janitor || janitor.length === 0) {
      return res.status(400).json("Janitor not found");
    }

    const { data: apartmentData, error: apartmentError } = await supabase
      .from("apartment")
      .select("id, apartmentnumber, building_id")
      .eq("apartmentnumber", apartment);

    if (apartmentError || !apartmentData || apartmentData.length === 0) {
      return res
        .status(404)
        .json(
          "No se encontraron registros. Por favor, ingrese un nombre y apellido válidos."
        );
    }

    let selectedApartmentId = null;
    for (let i = 0; i < apartmentData.length; i++) {
      if (apartmentData[i].building_id === building) {
        selectedApartmentId = apartmentData[i].id;
      }
    }

    if (!selectedApartmentId) {
      return res
        .status(400)
        .json("El apartamento no pertenece al edificio del conserje.");
    }

    const { data: visits, error: visitError } = await supabase
      .from("visits")
      .insert([
        {
          visitnames: name,
          visitlastnames: lastname,
          visitrun: rut,
          visitsbirthdate: birthdate,
          is_frequent: false,
          visitentry: timestampz,
          janitor_id: janitorId,
          apartment_id: selectedApartmentId,
        },
      ])
      .select("id");

    if (visitError || !visits || visits.length === 0) {
      return res.status(400).json("Failed to create visit");
    }

    const visitId = visits[0].id;

    const { data: vehicles, error: vehiclesError } = await supabase
      .from("vehicles")
      .insert([
        {
          ingreso: timestampz,
          licenseplate: plate,
          parkingslot: parking,
          visits_id: visitId,
        },
      ]);

    if (vehiclesError) throw vehiclesError;

    res.json({ success: true });
  } catch (error) {
    console.log(error.message);
    res.status(500).json("Server error");
  }
};

module.exports = notFrequentVehiclesAdmin;
