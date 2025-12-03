import type { PetProps } from '../../types/pet.types';
import PetInfo from '../PetInfo';
import './Pet.css';

interface PetComponentProps extends PetProps {
  image: string;
}

const Pet = (props: PetComponentProps) => {
  return (
    <div className="pet-container">
      <div className="pet-header">
        <h2>{props.name}</h2>
      </div>
      
      <div className="pet-content">
        <div className="pet-image-container">
          <img 
            src={props.image} 
            alt={`${props.name} - ${props.type}`}
            className="pet-image"
          />
        </div>
        
        <PetInfo pet={props} />
      </div>
    </div>
  );
};

export default Pet;


