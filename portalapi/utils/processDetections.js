const processDetections = async (detections) => {
  const data = detections.map((d) => d.description).join("\n");
  const lines = data.split("\n");
  let relevantData = {};
  let potentialDates = [];

  for (let i = 0; i < lines.length; i++) {
    switch (lines[i].toUpperCase()) {
      case "NOMBRES":
        relevantData.names = `${lines[i + 1]} ${lines[i + 2]}`;
        break;
      case "APELLIDOS":
        relevantData.lastnames = `${lines[i + 1]} ${lines[i + 2]}`;
        break;
      case "RUN":
        relevantData.run = lines[i + 1];
        break;
    }
    const dateRegex = /(\d{2})\s(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\s(\d{4})/i;
    const match = lines[i].match(dateRegex);
    if (match) {
      potentialDates.push(new Date(`${match[3]}-${match[2]}-${match[1]}`)); 
    }
  }

  if (potentialDates.length > 0) {
    const oldestDate = potentialDates.reduce((a, b) => a < b ? a : b);
    relevantData.birthdate = oldestDate.toISOString().substring(0, 10);
  } else {
    throw new Error("No valid dates found");
  }
  
  return relevantData;
};

module.exports = processDetections;
