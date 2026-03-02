import React from 'react'

export default function About() {
  return (
    <div className="prose mx-auto py-12">
      <h2>About Resell</h2>
      <p>Resell is a demo marketplace built with Django and React to showcase a modern
      full-stack application. Browse items, add to cart, and place orders—all in a
      fast, responsive interface.</p>
      <p>This project uses:</p>
      <ul>
        <li>Django &amp; Django REST Framework on the backend</li>
        <li>React with Vite, Tailwind CSS, and Axios on the frontend</li>
        <li>JWT authentication, CORS, and stateful cart/order handling</li>
      </ul>
      <p>Feel free to explore the code or extend it to make your own app!</p>
    </div>
  )
}