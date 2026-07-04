import { useState, useEffect } from "react";

const TASKS = [
  "Eat Food", "Photo Booth", "Drink Red Bull", 
  "Meet 3 People", "Dance", "Get a Sticker",
  "Selfie with Organizer", "High-Five Someone", "Cheer Loudly"
];

const App = () => {
  const [images, setImages] = useState<{ [key: number]: string }>({});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    // Load stored images from cache
    const storedImages = JSON.parse(localStorage.getItem("bingoImages") || "{}");
    setImages(storedImages);
  }, []);

  const handleCapture = (index: number) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.capture = "environment"; // Forces camera use
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const newImages = { ...images, [index]: reader.result as string };
          setImages(newImages);
          localStorage.setItem("bingoImages", JSON.stringify(newImages)); // Save in cache
          console.log("localStorage", localStorage.getItem("bingoImages"));
          setSelectedIndex(null); // Close modal after retake
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4">Bingo Challenge</h1>
      <div className="grid grid-cols-3 gap-4">
        {TASKS.map((task, index) => (
          <button 
            key={index} 
            onClick={() => (images[index] ? setSelectedIndex(index) : handleCapture(index))}
            className="relative w-24 h-24 bg-blue-500 text-white font-semibold flex items-center justify-center rounded-md shadow-md"
          >
            {images[index] ? (
              <img src={images[index]} alt="Task Completed" className="absolute inset-0 w-full h-full object-cover rounded-md" />
            ) : (
              <span className="text-center">{task}</span>
            )}
          </button>
        ))}
      </div>

      {/* Preview Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-80 flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-2">{TASKS[selectedIndex]}</h2>
            <img src={images[selectedIndex]} alt="Preview" className="w-full h-64 object-cover rounded-md mb-2" />
            <button 
              onClick={() => handleCapture(selectedIndex)}
              className="bg-red-500 text-white px-4 py-2 rounded-md shadow-md"
            >
              Retake Photo
            </button>
            <button 
              onClick={() => setSelectedIndex(null)}
              className="mt-2 text-gray-600 underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
