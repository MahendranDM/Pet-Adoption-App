import React from 'react'
import NavBar from './NavBar'

const AddPet = () => {
  return (
    <div>
      <NavBar/>  

<div className="container mt-4">
  <div className="row">
    <div className="col-12">

      <div className="row g-3">

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Pet ID</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Pet Name</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Species</label>
          <select className="form-select">
            <option>Select Species</option>
            <option>Dog</option>
            <option>Cat</option>
            <option>Rabbit</option>
            <option>Bird</option>
            <option>Hamster</option>
            <option>Fish</option>
            <option>Other</option>
          </select>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Breed</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Age (Years)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label d-block">Gender</label>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="gender"
            />
            <label className="form-check-label">Male</label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="gender"
            />
            <label className="form-check-label">Female</label>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label d-block">Vaccinated</label>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="vaccinated"
            />
            <label className="form-check-label">Yes</label>
          </div>

          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="vaccinated"
            />
            <label className="form-check-label">No</label>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Adoption Fee (₹)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Image URL</label>
          <input
            type="text"
            className="form-control"
            placeholder="https://example.com/pet.jpg"
          />
        </div>

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="Enter pet description..."
          ></textarea>
        </div>

        <div className="col-12">
          <button className="btn btn-success">
            Add Pet
          </button>
        </div>

      </div>

    </div>
  </div>
</div>




    </div>
  )
}

export default AddPet