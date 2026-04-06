const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

const processImages = async (files, garmentType) => {
  try {
    const formData = new FormData();
    formData.append('garment_type', garmentType);
    
    files.forEach((file) => {
      console.log("file path: "+JSON.stringify(file.path))
      formData.append('files', fs.createReadStream(file.path), file.originalname);
    });

    const response = await axios.post(`${ML_SERVICE_URL}/process`, formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    // Cleanup temp files after sending to ML service
    files.forEach((file) => {
      fs.unlink(file.path, (err) => {
        if (err) console.error('Error deleting temp file:', err);
      });
    });

    return response.data;
  } catch (error) {
    console.error('Error connecting to ML service:', error.message);
    throw new Error('ML Service Unavailable');
  }
};

module.exports = { processImages };
