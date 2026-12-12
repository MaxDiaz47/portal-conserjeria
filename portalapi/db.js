const express = require("express");
const app = express();
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

// TRAER LA DATA

async function insertData() {
  try {
    const { data } = await supabase.from("admin").insert({
      email: "admin2@example.com",
      password: "lajsndlasndljaasdasdasdsasdasdasdand",
      salt: "asmelsodin",
    });
    console.log("Registro completo");
  } catch (error) {
    console.log("Error insertando la data:" + error.message);
  }
}

async function readData(email) {
  try {
    const { data } = await supabase
      .from("admin")
      .select("salt")
      .eq("email", email);

    //console.log('Datos encontrados:', data);
    return data[0].salt;
  } catch (error) {
    console.log("Error mostrando la data:" + error.message);
  }
}

// ACTUALIZAR

async function updateData() {
  try {
    const { data } = await supabase
      .from("admin")
      .update({ email: "test@gmail.com" })
      .eq("id", "1");

    console.log("Updated");
    //console.log('Datos encontrados:', data);
    //return data;
  } catch (error) {
    console.log("Error actualizando la data:" + error.message);
  }
}

// REVISAR SI EXISTE EN LA TABLA, SI EXISTE ACTUALIZA Y SI NO, LA AGREGA

async function upsertData() {
  try {
    const { data } = await supabase.from("admin").upsert({
      id: 2,
      email: "test@gmail.com",
      password: "upaupaupauapuapuapupa",
      salt: "aaaaaaaaa",
    });
    console.log("Registro completo");
  } catch (error) {
    console.log("Error upserting la data:" + error.message);
  }
}

//DELETE

async function deleteData() {
  try {
    const { data } = await supabase
      .from("admin")
      .delete()
      .eq("id", "c2961587-5737-4a37-a662-21f57221bcfd");

    console.log("Eliminación completa");
  } catch (error) {
    console.log("Error eliminando la data:" + error.message);
  }
}

//insertData()
//console.log(readData('juan.perez@example.com'))
//updateData()
//upsertData()
//deleteData()

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//routes
// admin insert en comunidad

async function comunnityInsert(id) {
  try {
    const { data: janitor } = await supabase
      .from("janitor")
      .select("firstname, lastnames, building_id")
      .eq("id", id);

    const { data: building } = await supabase
      .from("building")
      .select("buildingname")
      .eq("id", janitor[0].building_id);

    console.log(building[0].buildingname);
  } catch (error) {
    console.log("Error mostrando la data:" + error.message);
  }
}

async function visitInsert(
  Nombre1,
  Nombre2,
  Apellido1,
  Apellido2,
  run,
  fechaNacimiento
) {
  try {
    const { data: visits } = await supabase.from("visits").insert({
      visitnames: Nombre1 + " " + Nombre2,
      visitlastnames: Apellido1 + " " + Apellido2,
      visitrun: run,
      visitbirthdate: fechaNacimiento,
    });
    console.log("Registro completo", visits[0].visitrun);
  } catch (error) {
    console.log("Error insertando la data:" + error.message);
  }
}

async function visitMatch(visitRUN) {
  try {
    const { data: visits } = await supabase
      .from("visits")
      .select("visitrun, is_frecuent")
      .eq("visitrun", visitRUN)
      .eq("is_frecuent", true);
    console.log("Visita frecuenta:", visits);
  } catch (error) {
    console.log("Error mostrando la data:" + error.message);
  }
}

async function readData2() {
  try {
    const { data } = await supabase.from("admin").select("*");

    //console.log('Datos encontrados:', data);
    console.log(data.length);
    return data.length;
  } catch (error) {
    console.log("Error mostrando la data:" + error.message);
  }
}

app.listen(6000, () => {
  console.log("Server running on port 6000");
});
