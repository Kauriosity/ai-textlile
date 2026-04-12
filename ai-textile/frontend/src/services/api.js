export const uploadImages = async (files, garmentType) => {
  const formData = new FormData();
  
  files.forEach((file) => {
    formData.append('files', file);
  });
  
  formData.append('garment_type', garmentType);

  try {
    const response = await fetch('http://localhost:5000/api/v1/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Upload failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    
    throw error;
  }
};
