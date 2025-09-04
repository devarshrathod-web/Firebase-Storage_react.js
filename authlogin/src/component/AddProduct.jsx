import axios from 'axios'
import React, { useState } from 'react'
import { Form, Button, Container, Card } from 'react-bootstrap'

function AddProduct() {
     
    const [count,setCount]=useState({
         image :"",
         price :"",
         title :""
    })
    
    function Handlesubmit(e){
      e.preventDefault()

      axios.post('http://localhost:3000/product', count)
      .then((res)=>{
        alert("Product added successfully!")
        console.log(res)
        setCount({
          image: "",
          price: "",
          title: ""
        });
      })
      .catch((err)=>console.log(err))
    }

    function OnChange(e){
      setCount({...count,[e.target.name]:e.target.value}) 
    }
  
  
  return (
    <Container className="my-5">
      <Card className="p-4 mx-auto" style={{ maxWidth: '500px' }}>
        <Card.Title className="text-center mb-4">Add New Product</Card.Title>
        <Form onSubmit={Handlesubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control 
              type="text" 
              name="image" 
              placeholder='Enter image URL' 
              onChange={OnChange} 
              value={count.image}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control 
              type="number" 
              name="price"  
              placeholder='Price' 
              onChange={OnChange} 
              value={count.price}
            />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>Description</Form.Label>
            <Form.Control 
              type="text" 
              name="title" 
              placeholder='Description' 
              onChange={OnChange} 
              value={count.title}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100">
            Submit
          </Button>
        </Form>
      </Card>
    </Container>
  )
}

export default AddProduct