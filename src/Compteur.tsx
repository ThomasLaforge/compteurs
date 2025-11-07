import { useCallback, useMemo } from "react";

import "./App.css";

export default function Compteur(props: {
  value: number;
  onChange: () => void;
}){
  const double = useMemo(() => {
    return props.value * 2
  }, [props])

  const isValueTooBig = useMemo(() => {
    return props.value > 5 && props.value < 10
  }, [props])

  const handleClick = useCallback(() => {
    props.onChange()
  }, [props])

  return (
    <div className="parent">
      <div
        onClick={handleClick}
        className={isValueTooBig ? "cpt-red" : "cpt-black"}
      >
        {props.value}
      </div>
      {double > 20 && (<div className="double">
        <div className="double-title">Double =</div>
        <div className="double-value">{double}</div>
      </div>
      )}
    </div>
  )
}