import { useCallback, useMemo, useState } from 'react';
import './App.css';
import Compteur from './Compteur';

function App() {
  const [compteurs, setCompteurs] = useState([0, 2, 0])

  const [prenom, setPrenom] = useState("")

  const sum = useMemo(() => {
    return compteurs.reduce((acc, v) => acc + v, 0)
  }, [compteurs])

  const handleChangeCpt = useCallback((index: number) => {
    const copy = [...compteurs]
    copy[index]++
    setCompteurs(copy)
  }, [compteurs])

  return (
    <>
      { compteurs.map( (c, i) => (
        <Compteur 
          key={i}
          value={c}
          onChange={() => handleChangeCpt(i)}
        />
      ))

      }
      <input
        value={prenom} 
        onChange={(e) => setPrenom(e.target.value)} 
      />
      <p>Sum : {sum}</p>
    </>
  )
}

export default App