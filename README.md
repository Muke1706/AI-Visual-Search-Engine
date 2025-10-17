# 🤖 AI-Powered Visual Search Engine

A full-stack web application that allows users to upload an image of a fashion product and receive visually similar items from a product catalog, using a content-based image retrieval (CBIR) system.

![Visual Search Engine in Action](link-to-your-screenshot-or-gif.gif) ## Live Demo

[Link to your deployed application]

## Key Features

-   **Semantic Visual Search**: Finds products based on visual content and meaning, not just tags.
-   **Interactive UI**: A clean, responsive interface for image uploads, previews, and dynamic result display.
-   **Full-Stack Architecture**: Built with a modern tech stack, including a dedicated RESTful API.
-   **Efficient Indexing**: Pre-processes a dataset of over 44,000 images into a searchable vector database.

## Technology Stack

-   **Frontend**: Next.js, React.js, Tailwind CSS
-   **Backend**: Node.js, Express.js
-   **AI / ML**: Python, Sentence Transformers (`clip-ViT-B-32`), Cosine Similarity, NumPy
-   **Core Libraries**: Multer (for file uploads), `child_process` (for Node-Python communication)

## How It Works

1.  **Offline Indexing**: A Python script pre-processes all product images, converting each into a mathematical vector embedding using a Vision Transformer (ViT) model. These vectors are stored locally.
2.  **User Upload**: A user uploads an image through the Next.js frontend.
3.  **API Request**: The frontend sends the image to a Node.js/Express.js backend.
4.  **Real-time Search**: The backend calls a Python script which generates a vector for the new image, calculates the cosine similarity against all pre-computed vectors, and returns the top 10 matches.
5.  **Display Results**: The backend sends the list of filenames back to the frontend, which then dynamically renders the result images.

## Setup and Installation

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/ai-visual-search-engine.git](https://github.com/your-username/ai-visual-search-engine.git)
    cd ai-visual-search-engine
    ```

2.  **Setup the Python Environment:**
    ```bash
    conda create -n visual_search python=3.9
    conda activate visual_search
    pip install -r requirements.txt
    ```
    *Note: You may need to run the `generate_embeddings.py` script first to create the vector database.*

3.  **Setup the Backend:**
    ```bash
    npm install
    ```

4.  **Setup the Frontend:**
    ```bash
    cd frontend
    npm install
    ```

5.  **Run the application:**
    -   In one terminal, start the backend server: `node server.js`
    -   In a second terminal, start the frontend server: `cd frontend` and then `npm run dev`