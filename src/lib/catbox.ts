
'use server';

export async function uploadFile(file: File): Promise<string | null> {
  const userHash = 'K53d9ed4e9b7b8fa5076169402'; // Your Catbox user hash
  if (!userHash) {
    console.error('Catbox user hash is not configured.');
    return null;
  }
  
  const formData = new FormData();
  formData.append('reqtype', 'fileupload');
  formData.append('fileToUpload', file);
  formData.append('userhash', userHash);


  try {
    const response = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
        const url = await response.text();
        // Catbox returns 'Invalid userhash.' as a 200 OK response, so we need to check the text
        if (url.includes('Invalid userhash')) {
            console.error('Catbox upload failed: Invalid userhash provided.');
            return null;
        }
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
