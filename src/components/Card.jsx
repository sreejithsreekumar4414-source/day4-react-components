// Card Component
// Day 4 Practice - Using Multiple Props

import Button from './Button';

function Card({ title, description, company, salary }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="company">{company}</p>
      <p className="description">{description}</p>
      <p className="salary">₹{salary}/month</p>
      <Button label="Apply Now" />
    </div>
  );
}

export default Card;
