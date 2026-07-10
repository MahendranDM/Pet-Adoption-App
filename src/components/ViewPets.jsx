import React, { useEffect, useState } from "react";
import axios from "axios";
import NavBar from "./NavBar";

const ViewPets = () => {
  const [data, changeData] = useState([]);

  const fetchData = () => {
    axios
      .get(
        "https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json"
      )
      .then((response) => {
        changeData(response.data);
      })
      .catch();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <div className="row g-4">

          {data.map((value, index) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={index}
            >
              <div className="card h-100 shadow">

                <img
                  src={value.image}
                  className="card-img-top"
                  alt={value.petName}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">
                  <h5 className="card-title">{value.petName}</h5>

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
                    Adoption Fee: ₹{value.adoptionFee}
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