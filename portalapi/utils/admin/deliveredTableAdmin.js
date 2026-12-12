const { createClient } = require("@supabase/supabase-js");
const moment = require('moment');

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const deliveredTableAdmin = async (req, res) => {
    try {
      const { building } = req.body;
      console.log(building);
  
      const { data: delivery } = await supabase
        .from("delivery")
        .select("id, admissiondate, detail, delivered, apartment_id")
        .eq("building_id", building)
        .eq("delivered", false);
  
      const fetchApartmentNumbers = delivery.map(async (item) => {
        const { data: apartment, error } = await supabase
          .from("apartment")
          .select("apartmentnumber")
          .eq("id", item.apartment_id)
          .single();
  
        return {
          ...item,
          apartmentnumber: apartment.apartmentnumber,
          admissiondate: moment(item.admissiondate).format('DD/MM/YYYY HH:mm:ss')
        };
      });
  
      const formattedDelivery = await Promise.all(fetchApartmentNumbers);
      res.json({ residents: formattedDelivery });
    } catch (err) {
      console.error(err.message || err);
      res.status(500).json({ message: "Server error" });
    }
  };  

module.exports = deliveredTableAdmin;
