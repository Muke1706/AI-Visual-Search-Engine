import sys
import pickle
import numpy as np
from PIL import Image
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# This script expects one command-line argument: the path to the uploaded image
uploaded_image_path = sys.argv[1]

# Load the pre-trained model
model = SentenceTransformer('clip-ViT-B-32')

# Load the pre-computed vectors and filenames from our database
with open('vectors.pkl', 'rb') as f:
    all_vectors = pickle.load(f)

with open('filenames.pkl', 'rb') as f:
    all_filenames = pickle.load(f)

# --- Search Logic ---

# 1. Generate the vector for the newly uploaded image
query_vector = model.encode(Image.open(uploaded_image_path))

# 2. Reshape vectors for calculation. We need to compare one against many.
query_vector = query_vector.reshape(1, -1)
database_vectors = np.array(list(all_vectors.values()))

# 3. Calculate cosine similarity between the query and all database images
similarities = cosine_similarity(query_vector, database_vectors)

# 4. Find the top 10 most similar images
# We get a list of indices (positions) of the most similar items
top_10_indices = np.argsort(similarities[0])[-10:][::-1]

# 5. Get the filenames of the top 10 images
top_10_filenames = [all_filenames[i] for i in top_10_indices]

# 6. Print the results as a comma-separated string.
# The Node.js server will capture this output.
print(','.join(top_10_filenames))