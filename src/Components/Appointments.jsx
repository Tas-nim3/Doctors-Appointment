import React from 'react';

const Appointments = ({ card, onCancel }) => {
    return (
        <div>
           <div className="rounded-2xl bg-white p-4 shadow-md">
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold">{card.name}</h1>
          <p>{card.education}</p>
        </div>
        <div>
          <p>Appointment Fee: {card.fee} Taka + VAT</p>
        </div>
      </div>
      <div className="my-4 border-t border-dashed border-gray-300"></div>
      <button
        className="btn btn-outline btn-error rounded-3xl w-full"
        onClick={onCancel}
      >
        Cancel Appointment
      </button>
    </div>  
        </div>
    );
};

export default Appointments;