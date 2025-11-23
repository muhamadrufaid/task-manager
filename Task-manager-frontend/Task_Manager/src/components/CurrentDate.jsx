import React from 'react';

const CurrentDate = () => {
  const getCurrentDate = () => {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const currentDate = new Date().toLocaleDateString('en-US', options);
    return currentDate;
  };

  return (
    <div className="text-center">
      <p className="text-lg md:text-3xl font-bold font-outfit">{getCurrentDate()}</p>
    </div>
  );
};

export default CurrentDate;
