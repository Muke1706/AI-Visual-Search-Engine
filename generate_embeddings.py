# We start by importing the necessary tools (libraries)
from sentence_transformers import SentenceTransformer
from PIL import Image
import os
import pickle

# This is the "engine" we talked about. A pre-trained AI model that understands images.
# The first time you run this, it will download the model (about 500MB).
print("Loading the AI model... (This might take a moment on the first run)")
model = SentenceTransformer('clip-ViT-B-32')

# This is the path to the folder where you saved all your product images.
# IMPORTANT: Make sure this path exactly matches your folder structure!
image_folder_path = 'data/images' 

# Get a list of all the image file names in your folder
image_files = [f for f in os.listdir(image_folder_path) if f.endswith(('.jpg', '.png', '.jpeg'))]

print(f"Found {len(image_files)} images to process.")

# This is where we will store the "digital fingerprints" (vectors) for each image.
all_embeddings = {}

# Now, we loop through each image file, one by one.
for image_file in image_files:
    try:
        # Create the full path to the image
        path = os.path.join(image_folder_path, image_file)

        # Use the model to turn the image into a vector (the digital fingerprint)
        embedding = model.encode(Image.open(path))

        # Store the vector with its corresponding filename
        all_embeddings[image_file] = embedding

        print(f"Processed: {image_file}")

    except Exception as e:
        # If an image is broken or can't be opened, we print an error and skip it.
        print(f"Error processing {image_file}: {e}")

# After processing all images, we save our results into two files.
# This is our "Vector Database".

# 1. A file containing the vectors themselves
with open('vectors.pkl', 'wb') as f:
    pickle.dump(all_embeddings, f)

# 2. A file containing just the list of filenames, which is useful for the API later.
with open('filenames.pkl', 'wb') as f:
    pickle.dump(list(all_embeddings.keys()), f)

print("\nAll images have been processed and embeddings have been saved!")
print("Created 'vectors.pkl' and 'filenames.pkl'.")