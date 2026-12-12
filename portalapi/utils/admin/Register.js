const generateRandomSalt = require("../../utils/randomSalt");
const { createClient } = require("@supabase/supabase-js");
const crypto = require("crypto");
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);


const Register = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const { data: existingAdmin, error: fetchError } = await supabase
      .from("admin")
      .select("email, id")
      .eq("email", email);

    if (fetchError || existingAdmin.length !== 0) {
      return res
        .status(401)
        .json("Correo electrónico ya registrado");
    }

    const salt = await generateRandomSalt();
    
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

    const { newAdmin } = await supabase.from("admin").insert({
      email: email,
      password: secondHash,
      salt: salt,
    });

    if (req.body.forceError) {
      console.log("Simulating server error...");
      throw new Error("Simulated server error");
    }
    
    res.status(200).json("Admin creado correctamente");

  } catch (err) {
    console.log(err.message);
    res.status(500).send("Server error");
  }
};

module.exports = Register;
