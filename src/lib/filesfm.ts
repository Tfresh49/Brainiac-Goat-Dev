
'use server';

export async function uploadFileToFilesFm(file: File): Promise<string | null> {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('https://api.files.fm/v2/files/upload', {
      method: 'POST',
      headers: {
        'api-key': process.env.FILES_FM_API_KEY || '',
      },
      body: formData,
    });

    const result = await response.json();

    if (response.ok && result.status === 'success') {
      // The API returns a 'file_id'. We need to construct the download URL.
      // A common pattern is https://files.fm/<file_id>
      // We will need to verify the final URL structure.
      // For now, let's assume we can get a direct link.
      // A better field might be result.data.download_url if available.
      // Based on docs, need to make another call to get file info.
      
      const fileId = result.data.id;
      const infoResponse = await fetch(`https://api.files.fm/v2/files/get?files_id[]=${fileId}`, {
         headers: {
           'api-key': process.env.FILES_FM_API_KEY || '',
         }
      });
      const infoResult = await infoResponse.json();

      if(infoResult.status === 'success' && infoResult.data[fileId]) {
         return infoResult.data[fileId].download_url;
      } else {
        console.error('files.fm get info failed:', infoResult);
        return null;
      }
    } else {
      console.error('files.fm upload failed:', result);
      return null;
    }
  } catch (error) {
    console.error('Error uploading to files.fm:', error);
    return null;
  }
}
