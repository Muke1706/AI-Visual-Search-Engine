"use client";

import { Literata } from 'next/font/google';

import { useState } from 'react';


const literata = Literata({
  subsets: ['latin'],
  weight: ['400'] // We'll use the 'extrabold' weight for our title.
});

export default function HomePage() {
  // --- STATE MANAGEMENT ---
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- FUNCTIONS ---
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResults([]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/api/search', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('API call failed');

      const data = await response.json();
      setResults(data.results);

    } catch (error) {
      console.error('Error during image search:', error);
      alert('An error occurred during the search. Please check the server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- JSX (The HTML Blueprint) ---
  return (
    /*
      MAIN PAGE CONTAINER
      - bg-purple-900: *** COMMENT *** Sets the deep purple background color for the whole page.
    */
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-violet-900 text-white">

      {/*
        UPLOAD CONTENT BOX
        - bg-slate-800: *** COMMENT *** Sets the dark charcoal/slate background color for contrast.
      */}
      <div className="w-full max-w-lg text-center bg-slate-800 p-8 rounded-lg shadow-xl border-4 border-pink-400">

        {/*
          TITLE / INSTRUCTION TEXT
          - ${pacifico.className}: *** NEW *** This applies the Pacifico font we configured.
        */}
        <h1 className={`${literata.className} text-4xl sm:text-5xl mb-6 text-white`}>
          Hey User, Upload Your Image
        </h1>

        <input
          id="file-upload"
          type="file"
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        {/*
          CUSTOM "SELECT IMAGE" BUTTON
          - bg-white text-purple-800: *** COMMENT *** White background with purple text for a highlighted look.
        */}
        <label
          htmlFor="file-upload"
          className="inline-block px-6 py-3 mb-6 bg-white text-purple-800 font-semibold rounded-full shadow-lg cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-105 hover:bg-gray-100"
        >
          Select Image
        </label>

        {preview && (
          <div className="mb-6 border-2 border-purple-500 rounded-lg overflow-hidden flex items-center justify-center bg-slate-700">
            <img src={preview} alt="Our uploaded image" className="max-h-60 w-auto object-contain p-2" />
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!selectedFile || isLoading}
          className="w-full px-6 py-3 text-white font-bold bg-indigo-500 rounded-full shadow-lg border-2 border-indigo-400 hover:bg-indigo-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-200 ease-in-out transform hover:scale-105"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>

        {/*
          *** NEW: LOADING INDICATOR SECTION ***
          - This entire 'div' will only appear on the screen if 'isLoading' is true.
          - flex items-center justify-center: Aligns the spinner and text horizontally.
        */}
        {isLoading && (
          <div className="mt-8 flex items-center justify-center">
            {/*
              SVG LOADING SPINNER
              - svg: This is the code for a vector graphic (an image made of code).
              - animate-spin: *** COMMENT *** This is a special Tailwind CSS class that applies a CSS spin animation.
              - h-8 w-8: Sets the height and width of the spinner.
              - text-white: Sets the color of the spinner.
            */}
            <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-lg font-semibold text-white">Processing... Please wait.</span>
          </div>
        )}
      </div>

      {results.length > 0 && (
        <div className="mt-12 w-full max-w-4xl">
          <h2 className="text-2xl font-bold mb-4 text-left text-white">Search Results</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {results.map((filename) => (
              <div key={filename} className="bg-pink-400 p-2 rounded-lg shadow-md border border-purple-600 hover:border-indigo-400 transition-all duration-200 ease-in-out transform hover:scale-105">
                <img
                  src={`http://localhost:8000/images/${filename}`}
                  alt={filename}
                  className="w-full h-full object-cover rounded"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}