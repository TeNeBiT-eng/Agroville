import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import "./notfound.css";

const NotFound = () => (
  <>
    <Navbar />
    <main className="notfound">
      <p className="notfound-code">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for may have moved, or the address may be incorrect.</p>
      <Link className="notfound-link" to="/">Return home</Link>
    </main>
  </>
);

export default NotFound;
