import React from "react";
import { Container, Navbar } from "react-bootstrap";

function Header() {
  return (
    <>
      <Navbar className="bg-info">
        <Container>
          <Navbar.Brand className="text-light fw-bolder">
            <img
              alt=""
              src="https://i.pinimg.com/originals/14/bd/f7/14bdf7aa1794bc0a9965bbff73deefe2.gif"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{" "}
            Counter-App
          </Navbar.Brand>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
