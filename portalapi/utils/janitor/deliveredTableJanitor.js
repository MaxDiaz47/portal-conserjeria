const { createClient } = require("@supabase/supabase-js");
const moment = require('moment');

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const deliveredTableJanitor = async (req, res) => {
  try {
    const user = req.user;

    console.log("asdasdas")

    const { data: building } = await supabase
      .from("janitor")
      .select("building_id")
      .eq("id", user);

    if (building.length === 0) {
      res.status(404).json({
        message:
          "No se encontraron registros. Por favor, ingrese un nombre y apellido válidos.",
      });
      return;
    }

    const { data: delivery } = await supabase
      .from("delivery")
      .select("id, admissiondate, detail, delivered, apartment_id")
      .eq("building_id", building[0].building_id)
      .eq("delivered", false);

     const fetchApartmentNumbers = delivery.map(async (item) => {
        const { data: apartment, error } = await supabase
          .from("apartment")
          .select("apartmentnumber")
          .eq("id", item.apartment_id)
          .single(); 
  
        if (error) {
          console.error("Error fetching apartment number:", error);
          return null; 
        }
  
        return {
          ...item,
          apartmentnumber: apartment.apartmentnumber,
          admissiondate: moment(item.admissiondate).format('DD/MM/YYYY HH:mm:ss')
        };
      });
      
      const formattedDelivery = await Promise.all(fetchApartmentNumbers);
      console.log(formattedDelivery);

    res.json({
        residents: formattedDelivery
    })
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Server error");
  }
};

module.exports = deliveredTableJanitor;
