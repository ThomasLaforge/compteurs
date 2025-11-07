import { useCallback, useMemo, useState } from 'react';
import './App.css';
import Compteur from './Compteur';

function App() {
  const [cpt1, setCpt1] = useState(0);
  const [cpt2, setCpt2] = useState(2);
  const [cpt3, setCpt3] = useState(0);
  
  const [prenom, setPrenom] = useState("")

  const sum = useMemo(() => {
    return cpt1 + cpt2+ cpt3
  }, [cpt1, cpt2, cpt3])

  const handleChangeCpt1 = useCallback(() => {
    setCpt1(cpt1 + 1)
  }, [cpt1])

  const handleChangeCpt2 = useCallback(() => {
    setCpt2(cpt2 + 1)
  }, [cpt2])

  const handleChangeCpt3 = useCallback(() => {
    setCpt3(cpt3 + 1)
  }, [cpt3])

  return (
    <>
      <Compteur value={cpt1} onChange={handleChangeCpt1} />
      <Compteur value={cpt2} onChange={handleChangeCpt2} />
      <Compteur value={cpt3} onChange={handleChangeCpt3} />
      <input
        value={prenom} 
        onChange={(e) => setPrenom(e.target.value)} 
      />
      <p>Sum : {sum}</p>
    </>
  )
}

export default App