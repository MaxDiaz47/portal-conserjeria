const path = require("path");
const { ImageAnnotatorClient } = require("@google-cloud/vision");
const { createClient } = require("@supabase/supabase-js");
const processDetections = require("../utils/processDetections");
const temporaryStore = require('../utils/temporaryStore');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const imageScan = async (req, res) => {
  try {
    const keyFilePath = path.resolve(__dirname, "../natural-pipe-419521-2fb0c9d28e78.json");
  
    const client = new ImageAnnotatorClient({
      keyFilename: keyFilePath,
    });
    let isFrequent = false;

    const user = req.user;

    const [result] = await client.textDetection(req.file.buffer);
    const detections = result.textAnnotations;

    const relevantData = await processDetections(detections);

    temporaryStore.set(user, relevantData);

    const { data: visits } = await supabase
      .from("visits")
      .select("is_frequent")
      .eq("visitrun", relevantData.run);

    if (!visits || visits.length === 0) {
      isFrequent = false;
    } else if (visits[0].is_frequent === false) {
      isFrequent = false;
    } else {
      isFrequent = true;
    }

    res.json(isFrequent);
  } catch (err) {
    res.status(500).json("Error in image analysis");
  }
};

module.exports = imageScan;
