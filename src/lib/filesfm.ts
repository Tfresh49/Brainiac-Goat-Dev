'use server';

export async function uploadFileToFilesFm(file: File): Promise<string | null> {
  const apiKey = process.env.FILES_FM_API_KEY;
  if (!apiKey) {
    console.error('files.fm API key is not configured in .env file.');
    // We throw an error here so it can be caught by the calling function
    throw new Error('Server configuration error: files.fm API key is missing.');
  }

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('https://api.files.fm/v2/files/upload', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
      },
      body: formData,
    });

    const result = await response.json();

    if (response.ok && result.status === 'success' && result.data?.id) {
      const fileId = result.data.id;
      const infoResponse = await fetch(`https://api.files.fm/v2/files/get?files_id[]=${fileId}`, {
         headers: {
           'api-key': apiKey,
         }
      });
      const infoResult = await infoResponse.json();

      if(infoResult.status === 'success' && infoResult.data?.[fileId]?.download_url) {
         return infoResult.data[fileId].download_url;
      } else {
        console.error('files.fm get info failed:', infoResult);
        throw new Error('Could not retrieve file URL after upload.');
      }
    } else {
      console.error('files.fm upload failed:', result);
      throw new Error(`File upload failed: ${result.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error uploading to files.fm:', error);
    // Re-throw the error to be handled by the calling function
    throw error;
  }
}