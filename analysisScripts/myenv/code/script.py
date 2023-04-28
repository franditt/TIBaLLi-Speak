import os,re, pickle
import wave, sys
from firebase_admin import credentials, storage, initialize_app
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns
from pydub import AudioSegment
from pydub.silence import split_on_silence
from python_speech_features import mfcc
from pydub.effects import normalize
import soundfile as sf



#import soundfile as sf

def extract_id_number(file_path):
    # Extract the category and word numbers from the file path
    _, category, word, file_name = file_path.split('/')
    category_number = re.search(r'Category(\d+)', category).group(1)
    word_number = re.search(r'Word(\d+)', word).group(1)
    # Extract the ID number from the file name using a regular expression
    match = re.search(r'rec(\d+)', file_name)
    if match:
        id_number = int(match.group(1))
        return id_number, category_number, word_number
    else:
        return None, category_number, word_number


def analize_graphs(data):

    # Create a pandas DataFrame
    df = pd.DataFrame(data)
    
    # 1. Table of categories and their frequency
    #category_table = df.groupby('categoryID').size().reset_index(name='count')
    #print(category_table)

    # 2. Table of words and their frequency
    #word_table = df.groupby('wordID').size().reset_index(name='count')
    #print(word_table)

    # 3. Bar chart of category frequencies


    # Create a DataFrame from the metadata list
    metadata_df = pd.DataFrame(data)

    # Rename the 'sex' column to 'gender'
    metadata_df.rename(columns={'sex': 'gender'}, inplace=True)

    # Set the style using seaborn
    sns.set_style("darkgrid")

    # Plot a countplot of the gender distribution
    sns.countplot(x="gender", data=metadata_df)
    plt.clf()

    # 4. Bar chart of word frequencies
    word_chart = df['wordID'].value_counts().plot(kind='bar')
    plt.xlabel('Word ID')
    plt.ylabel('Frequency')
    plt.title('Word Frequencies')
    plt.savefig('./figures/Word Frequencies.png')
    plt.clf()
    # 5. Pie chart of gender distribution
    gender_distribution = df['gender'].value_counts()
    gender_chart = gender_distribution.plot(kind='pie', autopct='%1.1f%%')
    plt.title('Gender Distribution of Audio Recordings')
    plt.legend(labels=gender_distribution.index.tolist(), loc='lower right')
    plt.savefig('./figures/Gender Distribution.png')
    plt.clf()

    # count the number of recordings for each word and gender
    word_gender_count = df.groupby(['wordID', 'gender']).size().reset_index(name='count')

    # plot a bar chart of the counts
    word_gender_count.pivot(index='wordID', columns='gender', values='count').plot(kind='bar')
    plt.xlabel('Word ID')
    plt.ylabel('Count')
    plt.title('Gender Distribution of Audio Recordings by Word')
    plt.savefig('./figures/Gender Distribution of Audio Recordings by Word.png')
    

def download_files(bucket_name, folder_path):
    # Initialize Firebase Admin SDK
    cred = credentials.Certificate('serviceAccountKey.json')
    initialize_app(cred, {'storageBucket': bucket_name})

    # Get a reference to the bucket
    bucket = storage.bucket()

    # Create a folder to store the downloaded files
    if not os.path.exists('downloaded_files'):
        os.makedirs('downloaded_files')

    # List all the files in the specified folder
    blobs = bucket.list_blobs(prefix=folder_path)

    if not blobs:
        print(f"No files found in {folder_path}")
        return
    
    
    # Initialize an empty list to store the metadata for each file
    metadata_list = []

    for blob in blobs:
        # Download the file
        file_name = os.path.basename(blob.name)
        file_path = os.path.join('downloaded_files', file_name)
        blob.download_to_filename(file_path)

        # Add the metadata for the file to the list
        id_number, category, word = extract_id_number(blob.name)
        metadata = {'filename': file_name, 'categoryID': category,'wordID': word, 'author': blob.metadata['author'],'gender': blob.metadata['gender']}
        metadata_list.append(metadata)

    # Return the metadata list
    with open('metadata_list.pkl', 'wb') as f:
        pickle.dump(metadata_list, f)

def waveVisualization(metadata):
    # Create a list to hold the audio data
    audio_data = []

    # Loop through each metadata dictionary and load the audio file
    for item in metadata:
        file_name = item['filename']
        file_name_path = "./downloaded_files/" + file_name

        # Load the audio file using pydub
        sound = AudioSegment.from_file(file_name_path)

        # Convert the audio data to a numpy array
        audio = sound.get_array_of_samples()
        sr = sound.frame_rate

        audio_data.append(audio)
    
    #print(audio_data)

    # Create a DataFrame from the metadata and audio data
    df = pd.DataFrame(metadata)
    df['audio_data'] = audio_data

    # Group the DataFrame by category and word ID
    grouped = df.groupby(['categoryID', 'wordID'])

    print(grouped)
    '''
    # Loop through each group and generate a wave visualization
    for name, group in grouped:
        plt.clf()
        plt.figure()
        for audio in group['audio_data']:
            samples = audio.get_array_of_samples()
            plt.plot(samples)
        plt.title(f"{name[0]} - {name[1]}")
        file_name = f"{name[0]}_{name[1]}.png"
        file_path = os.path.join('./waveFigures', file_name)
        plt.savefig(file_path)
    '''

# shows the sound waves
def noice_reduction(sound,name):
    
    # Extract the audio data as a numpy array
    audio_data = np.array(sound.get_array_of_samples())
    sample_rate = sound.frame_rate

    plt.clf()
    
    num_channels = sound.channels
    sample_width = sound.sample_width
    sample_rate = sound.frame_rate
    audio_data = np.array(sound.get_array_of_samples())

    # Calculate the number of frames
    num_frames = len(audio_data) // (num_channels * sample_width)

    # Convert the audio data to a numpy array
    audio_data = np.frombuffer(audio_data, dtype=np.int16)

    # Reshape the audio data into a two-dimensional array (one row per channel)
    audio_data = audio_data.reshape(-1, num_channels)

    # Split the audio file into segments using silence detection
    chunks = split_on_silence(sound, min_silence_len=10, silence_thresh=-30)

    # Apply noise reduction to each chunk using the built-in filter function
    for i, chunk in enumerate(chunks):
        filtered_chunk = chunk.low_pass_filter(4000)
        filtered_chunk = filtered_chunk.high_pass_filter(200)
        chunks[i] = filtered_chunk

    # Concatenate the filtered chunks back into a single audio file
    filtered_sound = None
    if chunks:
        filtered_sound = chunks[0]
        for chunk in chunks[1:]:
            filtered_sound = filtered_sound + chunk

    if filtered_sound is not None:
        # Export the filtered sound to a new WAV file
        filtered_sound.export("./modified_files/" + name + "_noice_red.wav", format="wav")
    else:
        sound.export("./modified_files/" + name + "_noice_red.wav", format="wav")

def compute_score(sound):
    # This function should compute a score for the quality of the noise-reduced audio
    # based on your specific use case
    # Example: compute the signal-to-noise ratio (SNR) of the audio
    snr = 10 * np.log10(np.sum(sound.get_array_of_samples()**2) / np.sum((sound - sound.dBFS)**2))
    return snr




def visualization(sound,name):
    
    # Extract the audio data as a numpy array
    audio_data = np.array(sound.get_array_of_samples())
    sample_rate = sound.frame_rate

    plt.clf()
    # Plot the audio waveform
    plt.plot(audio_data)
    plt.savefig("./modified_graph_files/" + name + ".png")
    plt.clf()  


def compression(audio,name):
    # Define the compression ratio and threshold
    compression_ratio = 4.0
    compression_threshold = -20.0

    # Apply the compression
    output_audio = audio.compress_dynamic_range(threshold=compression_threshold, ratio=compression_ratio)

    # Save the output audio file
    output_audio.export("./modified_files/" + name + "_compressed.wav", format="wav")

def removeSilenceParts(audio,name):

    start_trim = detect_leading_silence(audio)
    end_trim = detect_leading_silence(audio.reverse())

    duration = len(audio)    
    trimmed_sound = audio[start_trim:duration-end_trim]
    # Export the trimmed sound to a WAV file
    
    trimmed_sound.export("./modified_files/" + name + "_trimmed.wav", format="wav")

def detect_leading_silence(sound, silence_threshold=-50.0, chunk_size=10):
    trim_ms = 0 # ms

    assert chunk_size > 0 # to avoid infinite loop
    
    # Check the silence level of the audio before the first chunk
    pre_chunk_silence = sound[:chunk_size].dBFS
    if pre_chunk_silence >= silence_threshold:
        return 0
    
    # Iterate over chunks until you find the first one with sound
    while sound[trim_ms:trim_ms+chunk_size].dBFS < silence_threshold and trim_ms < len(sound):
        trim_ms += chunk_size

    return trim_ms

def normalization(audio,name):

    normalized_audio = normalize(audio, headroom=1.0)

    
    normalized_audio.export("./modified_files/" + name + "_normalized.wav", format="wav")

def clean_audio_files(metadata):

    directory = "./downloaded_files/"
   # files = ["recIbPNwaF3b1VIfmyid.wav", "rechKEvDRtzg3FLWroSd.wav", "recikVCMz30HFFrM2wCp.wav", "recflWoIDBVFLNaFtGvL.wav" , "recIi4v1PwR2UugyOQju.wav", "rec9XAhnr8ovQcr9zB09.wav", "rec7BBoWq4JZTwgSvP1l.wav", "recqONJdsf47ATOLW8jp.wav", "recwWgbkrE817wkeK76Z.wav", "recjYctUqKPbsoAkeO2G.wav", "recVYMMQ5aLRx7Edfron.wav", "rec9iRTmzim0svNxEXDK.wav"]
    files = ["recIbPNwaF3b1VIfmyid.wav"]
    for item in metadata: 
        full_path = directory + item['filename']
        if not os.path.exists(full_path):
            print(f"File {full_path} does not exist. Skipping...")
            continue
        file_name_with_extension = os.path.basename(full_path)        
        file_name_without_extension = os.path.splitext(file_name_with_extension)[0]  
        sound = AudioSegment.from_file(full_path)
        print(full_path)
        visualization(sound,file_name_without_extension)

        #waveVisualization(data)
    
        noice_reduction(sound,file_name_without_extension)
        sound_noice_reduction = AudioSegment.from_file("./modified_files/" + file_name_without_extension + "_noice_red"+".wav")
        visualization(sound_noice_reduction,file_name_without_extension + "_noice_red")
        removeSilenceParts(sound_noice_reduction,file_name_without_extension)
        sound_trimmed = AudioSegment.from_file("./modified_files/" + file_name_without_extension + "_trimmed"+".wav")
        visualization(sound_trimmed,file_name_without_extension + "_trimmed")
        normalization(sound_trimmed, file_name_without_extension)
        sound_normalized = AudioSegment.from_file("./modified_files/" + file_name_without_extension + "_normalized"+".wav")
        visualization(sound_normalized,file_name_without_extension + "_normalized")
        # Convert the audio to a numpy array
     
        audio_data, sample_rate = sf.read("./modified_files/" + file_name_without_extension + "_normalized"+".wav")

        # Apply pre-emphasis filtering
        preemph = 0.97
        preemphasized_signal = np.append(audio_data[0], audio_data[1:] - preemph * audio_data[:-1])

        # Compute the MFCC features
        nfft = 2048  # Increase the value of nfft
        mfcc_features = mfcc(preemphasized_signal, sample_rate, numcep=13, nfft=nfft)

        # Print the shape of the MFCC feature matrix
        print("heyyy")
        print(mfcc_features.shape)

def main():
    print("Welcome to my program!")

    #Download the files of the cloud and update the predownload ones
    #download_files('dagbani-speak.appspot.com', 'recordings/')

    # Load the metadata list from file
    with open('metadata_list.pkl', 'rb') as f:
        data = pickle.load(f)
    #analize_graphs(data)
    clean_audio_files(data)
    



    #equalization("output1.wav")
  

    

   
    


if __name__ == "__main__":
    main()
