import type { PetProps } from '../../types/pet.types';
import './PetInfo.css';

interface PetInfoProps {
  pet: PetProps;
}

const PetInfo = ({ pet }: PetInfoProps) => {
  return (
    <div className="pet-info">
      <div className="info-section">
        <h3>Basic Information</h3>
        <p><strong>Type:</strong> {pet.type}</p>
        <p><strong>Age:</strong> {pet.age} {pet.age === 1 ? 'year' : 'years'} old</p>
        {pet.breed && <p><strong>Breed:</strong> {pet.breed}</p>}
        <p><strong>Color:</strong> {pet.color}</p>
      </div>

      <div className="info-section">
        <h3>Preferences</h3>
        <p><strong>Favorite Food:</strong> {pet.favoriteFood}</p>
        <p><strong>Favorite Activity:</strong> {pet.favoriteActivity}</p>
      </div>
    </div>
  );
};

export default PetInfo;


