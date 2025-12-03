import { useState } from 'react';
import Pet from './components/Pet';
import { catData } from './data/pets.data';
import type { PetData } from './types/pet.types';
import './App.css';

const petImages = Object.values(
  import.meta.glob('./assets/gallery/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' })
) as string[];

function App() {
  const [pet] = useState<PetData>(catData);

  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handlePrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? petImages.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === petImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>My Pet</h1>
      </header>

      <div className="image-navigation">
        <button onClick={handlePrevious} className="nav-btn nav-btn-left">
          Forward
        </button>
        <button onClick={handleNext} className="nav-btn nav-btn-right">
          Next
        </button>
      </div>

      <Pet {...pet} image={petImages[currentImageIndex]} />
    </div>
  );
}

export default App;
