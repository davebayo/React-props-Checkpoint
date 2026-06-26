// src/components/PlayersList.js
import React from "react";
import Player from "./Player";
import players from "../players";
import { Row, Col } from "react-bootstrap";

function PlayersList() {
  return (
    <Row className="justify-content-center">
      {players.map((player, index) => (
        <Col key={index} md={3}>
          <Player {...player} />
        </Col>
      ))}
    </Row>
  );
}

export default PlayersList;
