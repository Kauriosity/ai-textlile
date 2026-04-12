const mlService = require('../services/mlService');

const handleUpload = async (req, res, next) => {
  console.log(JSON.stringify(req.body))
  try {
    const { garment_type } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }

    if (!garment_type) {
      return res.status(400).json({ error: 'Garment type is required' });
    }
    console.log("mera baby ganda h")
    const result = await mlService.processImages(files, garment_type);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handleUpload };
