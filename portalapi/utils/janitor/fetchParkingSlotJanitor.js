const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const fetchParkingSlotJanitor = async (req, res) => {
  try {
    const user = req.user;
    const { data: janitor, error: janitorError } = await supabase
      .from("janitor")
      .select("building_id")
      .eq("id", user);

    if (janitorError || !janitor || janitor.length === 0) {
      return res.status(400).json("Janitor not found");
    }

    const building = janitor[0].building_id;

    const { data: apartments, error: apartmentError } = await supabase
      .from("apartment")
      .select("id, apartmentnumber")
      .eq("building_id", building);

    if (apartmentError || !apartments || apartments.length === 0) {
      return res.status(404).json("No apartments found for this building");
    }

    const apartmentIds = apartments.map((a) => a.id);

    const { data: vehicles, error: vehiclesError } = await supabase
      .from("vehicles")
      .select(
        `
            id,
            parkingslot,
            licenseplate,
            ingreso,
            visits!inner (
              apartment_id
            )
          `
      )
      .in("visits.apartment_id", apartmentIds);

    if (vehiclesError || !vehicles || vehicles.length === 0) {
      return res
        .status(404)
        .json("No parking slots found for these apartments");
    }

    const { data: parkingTime, error: parkingError } = await supabase
      .from("parkingtime")
      .select("building_id, parkinglimit, warningtime")
      .eq("building_id", building);

    if (parkingError || !parkingTime || parkingTime.length === 0) {
      return res.status(404).json("No parking time found for this building");
    }

    const parkingLimit =
      parkingTime.length > 0 ? parkingTime[0].parkinglimit : null;
    const warning = parkingTime.length > 0 ? parkingTime[0].warningtime : null;

    const result = vehicles.map((vehicle) => {
      const apartment = apartments.find(
        (a) => a.id === vehicle.visits.apartment_id
      );

      return {
        id: vehicle.id,
        parkingslot: vehicle.parkingslot,
        licenseplate: vehicle.licenseplate,
        apartmentnumber: apartment ? apartment.apartmentnumber : null,
        ingreso: vehicle.ingreso,
        parkinglimit: parkingLimit,
        warning: warning,
      };
    });

    console.log(result);
    res.json(result);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = fetchParkingSlotJanitor;
