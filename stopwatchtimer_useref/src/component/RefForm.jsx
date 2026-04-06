
import React from 'react'
import { useRef } from "react";

const RefForm = () => {
  
  const nameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value
    };

    console.log("Form Data:", formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (

    <div>
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} type="text" placeholder="Name" /><br /><br />
      <input ref={emailRef} type="email" placeholder="Email" /><br /><br />
      <input ref={phoneRef} type="tel" placeholder="Phone" /><br /><br />
      <button type="submit">Submit</button>
    </form>
    </div>
  );
}

    
  

export default RefForm