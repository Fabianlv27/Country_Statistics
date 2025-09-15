import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend ,ResponsiveContainer } from 'recharts';
import {useState} from 'react'
import Circulo from './circulo'
import './maps.css'
function grafics({cvdata,thelastelement}) {

  const casosMundiales= 179000000
  const porcentaje= ((casosMundiales/thelastelement)/100).toFixed(2) +"%"
  
        return (
          <>
           <div className="line">
                
          <LineChart width={600} height={300} data={Object.entries(cvdata).map(([date, data]) => ({ date, total: data.total }))}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
          >
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total" stroke="#8884d8" name='total-cases' activeDot={{ r: 8 }} />
          </LineChart>
          </div>
          <div className="porcent">
            <h3>Casos totales</h3>
           <p>{thelastelement}</p>
            <h3>Porcentaje mundial</h3>
            <p>{porcentaje}</p>
            <Circulo/>
          </div>
          </>
         
        
        
        );
      };
  


export default grafics