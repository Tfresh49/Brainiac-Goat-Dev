
'use server';

export async function uploadImage(imageFile: File): Promise<string | null> {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    console.error('ImgBB API key is not configured.');
    return null;
  }

  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      return result.data.url;
    } else {
      console.error('ImgBB upload failed:', result.error.message);
      return null;
    }
  } catch (error) {
    console.error('Error uploading image to ImgBB:', error);
    return null;
  }
}
