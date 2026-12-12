const { createClient } = require("@supabase/supabase-js");
const generateRandomSalt = require("../randomSalt");
const crypto = require("crypto");
require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const registerJanitor = async (req, res) => {
  const data = req.body;
  console.log(data);

  const building = data.buildingid;
  const username = data.firstname + data.lastnames;
  console.log(username);
  // ver si existe el email
  const { data: existingJanitor } = await supabase
    .from("janitor")
    .select("email")
    .eq("email", data.email);

  if (existingJanitor.length !== 0) {
    return res.status(401).send("Email ya registrado");
  }

  // generar sal, unirla a la contraseña, hashear 2 veces e insertar en la base de datos en supabase
  const salt = await generateRandomSalt();
  console.log(salt);
  const saltedPassword = salt + data.password;
  const firstHash = crypto
    .createHash("sha512")
    .update(saltedPassword)
    .digest()
    .toString("hex");
  const secondHash = crypto
    .createHash("sha512")
    .update(firstHash)
    .digest()
    .toString("hex");
  console.log(secondHash);

  try {
    const { data: newJanitor } = await supabase.from("janitor").insert({
      username: username,
      email: data.email,
      password: secondHash,
      salt: salt,
      firstname: data.firstname,
      lastnames: data.lastnames,
      building_id: building,
    });

    res.status(200).json({
      message: "Todo correcto.",
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
};

module.exports = registerJanitor;
