import React from 'react';

function RatingStars({ value = 0, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  const roundedValue = Math.round(Number(value) || 0);

  const handleClick = (starValue) => {
    if (interactive && onChange) {
      onChange(starValue);
    }
  };

  return (
    <div className={`star-rating ${interactive ? 'interactive' : ''}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={`star ${star <= roundedValue ? 'filled' : ''}`}
          onClick={() => handleClick(star)}
          title={interactive ? `Rate ${star} star${star > 1 ? 's' : ''}` : `${value} out of 5`}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

export default RatingStars;
