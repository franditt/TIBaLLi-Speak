import os,re, pickle
from firebase_admin import credentials, storage, initialize_app
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns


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


def graphs(data):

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
    
    category_chart = df['categoryID'].value_counts().plot(kind='bar')
    plt.xlabel('Category ID')
    plt.ylabel('Frequency')
    plt.title('Category Frequencies')
    plt.savefig('./figures/Category Frequencies.png')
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

def main():
    print("Welcome to my program!")

    #Download the files of the cloud and update the predownload ones
    #download_files('dagbani-speak.appspot.com', 'recordings/')

    # Load the metadata list from file
    with open('metadata_list.pkl', 'rb') as f:
        data = pickle.load(f)
    #print(new)
    graphs(data)


if __name__ == "__main__":
    main()
