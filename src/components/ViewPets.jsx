import React, { useState } from "react";
import NavBar from "./NavBar";

const ViewPets = () => {

  const [data, changeData] = useState([
    {
      petId: "P101",
      image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
      petName: "Buddy",
      species: "Dog",
      breed: "Golden Retriever",
      age: 3,
      gender: "Male",
      adoptionFee: "₹8,000"
    },
    {
      petId: "P102",
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=500",
      petName: "Luna",
      species: "Cat",
      breed: "Persian",
      age: 2,
      gender: "Female",
      adoptionFee: "₹5,500"
    },
    {
      petId: "P103",
      image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=500",
      petName: "Rocky",
      species: "Dog",
      breed: "Beagle",
      age: 4,
      gender: "Male",
      adoptionFee: "₹7,000"
    },
    {
      petId: "P104",
      image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=500",
      petName: "Milo",
      species: "Rabbit",
      breed: "Mini Lop",
      age: 1,
      gender: "Male",
      adoptionFee: "₹3,000"
    },
    {
      petId: "P105",
      image: "https://images.unsplash.com/photo-1501706362039-c6e80948f11f?w=500",
      petName: "Bella",
      species: "Dog",
      breed: "Labrador",
      age: 5,
      gender: "Female",
      adoptionFee: "₹9,000"
    },
    {
      petId: "P106",
      image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=500",
      petName: "Coco",
      species: "Cat",
      breed: "Siamese",
      age: 2,
      gender: "Female",
      adoptionFee: "₹6,000"
    },
    {
      petId: "P107",
      image: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?w=500",
      petName: "Charlie",
      species: "Dog",
      breed: "Pug",
      age: 3,
      gender: "Male",
      adoptionFee: "₹7,500"
    },
    {
      petId: "P108",
      image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=500",
      petName: "Kiwi",
      species: "Bird",
      breed: "Parrot",
      age: 1,
      gender: "Female",
      adoptionFee: "₹2,500"
    }
  ]);

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <div className="row g-4">

          {data.map((value, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow">

                <img
                  src={value.image}
                  className="card-img-top"
                  alt={value.petName}
                  style={{
                    height: "250px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body">

                  <h5 className="card-title">
                    {value.petName}
                  </h5>

                  <p className="card-text">
                    <strong>Species:</strong> {value.species}
                  </p>

                  <p className="card-text">
                    <strong>Breed:</strong> {value.breed}
                  </p>

                  <p className="card-text">
                    <strong>Age:</strong> {value.age} Years
                  </p>

                  <p className="card-text">
                    <strong>Gender:</strong> {value.gender}
                  </p>

                  <p className="card-text fw-bold text-success">
                    Adoption Fee: {value.adoptionFee}
                  </p>

                  <button className="btn btn-primary w-100">
                    Adopt Now
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default ViewPets;