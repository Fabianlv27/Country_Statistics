import React, { useEffect, useState } from 'react';
import Grafics from './grafics';

const CvApi = ({ pais }) => {
  const [cvdata, setCvdata] = useState([]);
const [last, setlast] = useState("")
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://api.api-ninjas.com/v1/covid19?country=${pais}`, {
          headers: {
            'X-Api-Key': 'weLXznkhWMAk4FhrRWI00A==oEw7HFdDX5gdXKzY', // Replace with your actual API key
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json()
        const first= result[0].cases
        const fechas=Object.keys(first)
      

setlast(first[fechas[fechas.length -1]].total)
        setCvdata(first);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchData();
  }, [pais]);

  useEffect(() => {
    const logDataAfterDelay = setTimeout(() => {
      console.log(cvdata);
      console.log(last)
    }, 1000);

    return () => clearTimeout(logDataAfterDelay); // Clear the timeout on component unmount or dependency change
  }, [cvdata]);

  return (
    <>
     <Grafics cvdata={cvdata} thelastelement={last} />
    </>
  );
};

export default CvApi;
