const admin = require('firebase-admin');
const archiver = require('archiver');
const fs = require('fs');
const readline = require('readline');
const logStream = fs.createWriteStream('Exported_files/FirebaseFilesData.txt', {flags: 'w+'});

// Read the JSON files
const categories = JSON.parse(fs.readFileSync('../assets/categoryData.json'));
const words = JSON.parse(fs.readFileSync('../assets/wordsData.json'));

// Create a new archive object
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level
});

// Create a writable stream to save the zip file
const zipFile = fs.createWriteStream('Exported_files/FirebaseFiles.zip');

// Pipe the archive data to the zip file stream
archive.pipe(zipFile);

// Initialize Firebase app and authenticate user
var serviceAccount = require('../keysFromFirebase/serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: 'tiballimobileappfilesonline.appspot.com'
});

const bucket = admin.storage().bucket();

bucket.getFiles(async function(err, files) {
      if (err) {
        console.error('Error getting files from Firebase Storage:', err);
        reject(err);
        return;
      }
    
      console.log(`Listing the files in Firebase Storage...`);
      logStream.write(`Listing the files in Firebase Storage...\n`);
      const filesByFolder = {};
    
      for (const file of files) {
        const folderPath = file.name.split('/').slice(0, -1).join('/');
        const folderParts = folderPath.split('/');
    
        if (folderParts.length === 3) {
          const categoryValue = folderParts[1].slice(-1);
          const categoryLabel =
            categories.find((c) => c.value === categoryValue)?.label ||
            `Unknown category ${categoryValue}`;
          const wordValue = folderParts[2].slice(-1);
          const wordLabel =
            words.find((w) => w.value === wordValue)?.label ||
            `Unknown word ${wordValue}`;
          const label = `Category: "${categoryLabel}" - Word: "${wordLabel}"`;
    
          let authorData, genderData;
          try {
            const metadata = await file.getMetadata();
            authorData = metadata[0].metadata.author;
            genderData = metadata[0].metadata.gender;
          } catch (error) {
            console.error('Error getting metadata:', error);
          }
    
          filesByFolder[label] = filesByFolder[label] || [];
          filesByFolder[label].push({
            name: file.name,
            uploadDate: file.metadata.timeCreated,
            author: authorData,
            gender: genderData
          });	  
        }
      }
  Object.entries(filesByFolder).forEach(([label, files]) => {
  
    if (files.length > 1) {
      console.log(`\n${label} has recording files in the following ${files.length} filenames and upload dates:\n`);
      logStream.write(`\n${label} has recording files in the following ${files.length} filenames and upload dates:\n`);
    } else {
      console.log(`\n${label} has recording files in the following ${files.length} filename and upload date:\n`);
      logStream.write(`\n${label} has recording files in the following ${files.length} filename and upload date:\n`);
    }
	var count =0;
    files.forEach((file) => {
		count++;
      const dateObj = new Date(file.uploadDate);
      const options = { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true };
      const formattedDate = dateObj.toLocaleDateString('en-US', options);
	  console.log(`-> ${count}) ${file.name.split('/').pop()}  ( Uploaded on: ${formattedDate}) - Contributor: ${file.author} (${file.gender} )`);
	  logStream.write(`-> ${count}) ${file.name.split('/').pop()}  ( Uploaded on: ${formattedDate}) - Contributor: ${file.author} (${file.gender})\n`);
   });
    
     console.log(`\n---------------------------------------------------------------------------------------------------------------------------`);
      logStream.write(`\n\n---------------------------------------------------------------------------------------------------------------------------\n`);
  });

  console.log(`\n\nAll the data are saved to the file 'Exported_files/FirebaseFilesData.txt' and the zip file 'Exported_files/FirebaseFiles.zip'!`);
 
// Loop through the files in the Firebase Storage bucket
files.forEach((file) => {
  const filePath = file.name;

  // Get the folder path for the file
  const folderPath = filePath.substring(0, filePath.lastIndexOf('/'));

  // Get the file name and extension
  const fileName = filePath.split('/').pop();

  // Add each file to the archive, preserving the folder structure
  archive.append(bucket.file(filePath).createReadStream(), { name: folderPath + '/' + fileName });
});

// Finalize the archive and write it to the stream
archive.finalize((err, bytes) => {
  if (err) {
    console.error('Error finalizing the archive:', err);
    return;
  }


  // Close the log stream and zip file stream
  logStream.end();
  zipFile.end();
});

});



