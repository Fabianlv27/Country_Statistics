import {useEffect,useState} from 'react'
import './maps.css'

function FlagApi({cc}) {
const [flagUrl, setFlagUrl] = useState("")
useEffect(()=>{
    const fetchflag= async()=>{
        try{
            const response= `https://flagcdn.com/${cc.toLowerCase()}.svg`
          await  setFlagUrl(response)
        }
        catch (error) {console.error('Error fetching flag:', error)}
    } 
   fetchflag()
},[cc])
  return (
    <img src={flagUrl} className='bandera'/>
  )
}

export default FlagApi