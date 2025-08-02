
'use server';

export async function uploadFile(file: File): Promise<string | null> {
  const formData = new FormData();
  formData.append('reqtype', 'fileupload');
  formData.append('fileToUpload', file);

  try {
    const response = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
        const url = await response.text();
        return url;
    } else {
        const errorText = await response.text();
        console.error('Catbox upload failed:', errorText);
        return null;
    }
  } catch (error) {
    console.error('Error uploading to Catbox:', error);
    return null;
  }
}
