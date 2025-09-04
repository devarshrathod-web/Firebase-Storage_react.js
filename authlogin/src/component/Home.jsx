import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';


const backgroundImageUrl = 'https://i.pinimg.com/1200x/a8/a4/1d/a8a41ded225bb6455cdf2f55e7120c75.jpg';

function Home() {
  const heroStyle = {
    backgroundImage: `url(${backgroundImageUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '94vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    position: 'relative',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for better text contrast
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 1, // Ensure content is on top of the overlay
    color: 'white',
  };

  return (
    <div style={heroStyle}>
      <div style={overlayStyle}></div>
      <div className="container" style={contentStyle}>
        <h1 className="display-4 fw-bold">Discover Your Next Favorite Product</h1>
        <p className="lead my-4">
          Explore our curated selection of high-quality items designed to meet your every need.
        </p>
        <button className="btn btn-primary btn-lg" type="button">
          Shop Now
        </button>
      </div>
    </div>
  )
}

export default Home