import './maps.css'
import {useState, useEffect} from 'react'
import countryMapping from './datas/abrev.json'
import stringSimilarity from 'string-similarity';
import FlagApi from './flagApi'
import CvApi from './cvApi'

function Estados({pais}) {
  const [abreviation, setsmaller] = useState("")


  useEffect(() => {
    convertsmall();
    
  }, [pais]);

  const convertsmall=()=>{
const countryNames= Object.values(countryMapping)

  const {bestMatch}=stringSimilarity.findBestMatch(pais,countryNames)
  if (bestMatch.rating> 0.4){
   const matchedCountry= bestMatch.target
    const abrev= Object.keys(countryMapping).find(key => countryMapping[key]=== matchedCountry)
    setsmaller(abrev || 'coulnd find it')

  }

  }

  
  return (

    <section id='estados'>
      <div className='flagandh2'>
        <FlagApi cc={abreviation}/>
        <h2>{pais}</h2>
      </div>
        <div className="estadisticas">
            <CvApi pais={pais}/>
        </div>
        
    
    </section>
  )
}

export default Estados