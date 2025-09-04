import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import GoogleButton from 'react-google-button';

const Login = () => {
   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div>
       <Button variant="primary" onClick={handleShow}>
          Login Now
      </Button>

      <Modal show={show} onHide={handleClose} centered>
  <Modal.Header closeButton>
    <Modal.Title className="text-primary">Create Account</Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <form>
      <div className="mb-3">
        <input
          type="email"
          className="form-control"
          placeholder="you@example.com"
          onChange={(e) => setemail(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="password"
          className="form-control"
          placeholder="••••••••"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button onClick={(e)=>hendallogin(e)} type="submit" className="btn btn-primary w-100 mb-3">
        Sign Up
      </button>

      <GoogleButton
        className="w-100 mb-2"
        
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      />
    </form>
  </Modal.Body>

  <Modal.Footer>
    <Button variant="secondary">
      Close
    </Button>
  </Modal.Footer>
</Modal>
    </div>
  )
}

export default Login