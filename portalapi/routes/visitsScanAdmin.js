const express = require("express");
const router = express.Router();
const authorizationAdmin = require("../middleware/authorizationAdmin");
const multer = require("multer");
const upload = multer();
const imageScan = require("../utils/imageScan");
const formSubmissionScanAdmin = require("../utils/admin/formSubmissionScanAdmin");
const winston = require('winston');

// Configurar winston
const logger = winston.createLogger({
    level: 'debug',
    format: winston.format.combine(
      winston.format.timestamp(), // Agrego una marca de tiempo a los logs
      winston.format.printf(({ timestamp, level, message }) => {
        return `${timestamp} [${level}]: ${message}`;
      })
    ),
    transports: [
      new winston.transports.Console(),
      new winston.transports.File({ filename: 'app.log' })
    ]
  });
  
  router.post("/upload-image", upload.single("image"), authorizationAdmin, (req, res, next) => {
    logger.debug("Inicio de procesamiento de imagen para visitasScanAdmin");
    logger.info("Imagen recibida correctamente");
    imageScan(req, res, next);
  });
  
  router.post("/submit-data", authorizationAdmin, (req, res, next) => {
    logger.debug("Inicio de envío de datos adicionales para visitasScanAdmin");
    formSubmissionScanAdmin(req, res, next);
  });
  
  router.use((err, req, res, next) => {
    logger.error("Error interno del servidor:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  });

  module.exports = router;