const isVerify = async (req, res) => {
    try {
      if (req.body.forceError) {
        console.log("Simulating server error...");
        throw new Error("Simulated server error");
      }
      res.json(true);
    } catch (err) {
      console.log(err.message);
      res.status(500).send("Server error");
    }
  };
  
  module.exports = isVerify;
  