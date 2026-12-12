const { createClient } = require("@supabase/supabase-js");
const crypto = require("crypto");
const path = require('path');
const dotenv = require('dotenv');
const jwtGenerator = require("../janitor/jwtGeneratorJanitor");
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data: existingJanitor, error: fetchError } = await supabase
      .from("janitor")
      .select("password, salt, firstname, lastnames, id, building_id")
      .eq("email", email);

    if (fetchError || existingJanitor.length === 0) {
      return res
        .status(401)
        .json("Correo electrónico o contraseña incorrectos");
    }

    const janitor = existingJanitor[0];

    const salt = janitor.salt;
    const saltedPassword = salt + password;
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

    if (janitor.password !== secondHash) {
      return res
        .status(401)
        .json("Correo electrónico o contraseña incorrectos");
    }

    const token = jwtGenerator(janitor.id);

    res.json({
      token: token,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
};

module.exports = Login;