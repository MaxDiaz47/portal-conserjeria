const authorizationJanitor = require("../middleware/authorizationJanitor");
const { createClient } = require("@supabase/supabase-js");
const axios = require("axios");

require("dotenv").config();

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const sendMessageDelivery = async (req, res) => {
  const user = req.body;
  console.log(user);

  let phones = [];
  let text = ""

  if (user.detail === "food"){
    text = "COMIDA"
  } else {
    text = "PAQUETE"
  }

  console.log(text)

  for (let i = 0; i < user.residentIds.length; i++) {
    const { data: residentsNumber, error } = await supabase
      .from("apartment")
      .select("residentcellphone")
      .eq("id", user.residentIds[i]);

    if (error) {
      console.error(
        "Error trayendo la información de Supabase:",
        error.message
      );
      return res.status(500).send("Error trayendo la información de Supabase");
    }

    if (residentsNumber.length === 0) {
      console.error(
        "No se encontró información del residente:",
        user.residentIds[i]
      );
      continue;
    }

    phones.push("569" + residentsNumber[0].residentcellphone);
  }

  console.log(phones);

  let errors = [];
  for (let i = 0; i < phones.length; i++) {
    const config = {
      method: "post",
      url: "https://graph.facebook.com/v19.0/290140754188337/messages",
      headers: {
        Authorization: "Bearer " + process.env.WHATSAPP_API_TOKEN,
        "Content-Type": "application/json",
      },
      data: JSON.stringify({
        messaging_product: "whatsapp",
        to: phones[i],
        type: "template",
        template: {
          name: "testing",
          language: {
            code: "es",
          },
          components: [
            {
              type: "body",
              parameters: [{ type: "text", text: text }],
            },
          ],
        },
      }),
    };

    try {
      const response = await axios(config);
      console.log("Mensaje enviado con éxito!", response.data);
    } catch (error) {
      console.error("Error enviando mensaje:", phones[i], error);
      errors.push(error);
    }
  }

  if (errors.length > 0) {
    return res
      .status(500)
      .send({ message: "Errors occurred while sending messages", errors });
  }

  res.status(200).json("Messages sent");
};

module.exports = sendMessageDelivery;
