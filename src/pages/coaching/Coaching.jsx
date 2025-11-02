import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';


const CoachingPage = () => {
    const [selectedFilter, setSelectedFilter] = useState('Regular Coaching');

    const filters = [
        'Regular Coaching',
        'Personal Coaching',
        'Subscription',
        'Facilities'
    ];

    const content = {
        'Regular Coaching': 'Our regular coaching offers structured training sessions with experienced coaches, focusing on technique, strategy, and fitness to help players develop their skills.',
        'Personal Coaching': 'Personal coaching provides one-on-one training with customized plans to improve specific skills and techniques.',
        'Subscription': 'Get exclusive access to coaching videos, expert advice, and personalized feedback through our subscription service.',
        'Facilities': (
            <ul>
                <li>Professional Coaching</li>
                <li>Regular Tournaments</li>
                <li>Fitness and Conditioning</li>
                <li>Turf Wickets</li>
                <li>Best Green Grass</li>
                <li>Cemented Wickets</li>
                <li>Center Wickets</li>
                <li>Bowling Machines</li>
            </ul>
        )
    };

    return (
        <Container fluid className="coaching-page">
            <Row className="filter-buttons">
                {filters.map(filter => (
                    <Col key={filter} xs={6} md={3} className="mb-3">
                        <Button 
                            className={`filter-btn ${selectedFilter === filter ? 'active' : ''}`} 
                            onClick={() => setSelectedFilter(filter)}
                        >
                            {filter}
                        </Button>
                    </Col>
                ))}
            </Row>

            <Row className="content-section">
                <Col className="content-display">
                    {content[selectedFilter]}
                </Col>
            </Row>
        </Container>
    );
};

export default CoachingPage;
