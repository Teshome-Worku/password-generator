import { useState ,useRef} from "react";
const PasswordGenerator=()=>{
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const[includeUpper, setIncludeUppercase] = useState(true);
  const[includeLower, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [error,setError]=useState(false);
  const[available,setAvailable]=useState(false)
  const passwordRef=useRef(null);
  const[copy,setCopy]=useState(true);
  const [strength, setStrength] = useState("");
  const getStrength = (password) => {
    let score = 0;
  
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
  
    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  const generatePassword = () => {
    let chars = "";
  
    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?/";
  
    if (!chars) {
        setError(true)
        setTimeout(()=>{
            setError(false)
        },2000)
      return;
    }
  
    let generated = "";
  
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generated += chars[randomIndex];
    }
  
    setPassword(generated);
    setStrength(getStrength(generated));

  };

  const copyPassword=()=>{
    if(!password){
        setAvailable(true)
        setTimeout(()=>{
            setAvailable(false)
        },2000)
        return;
    }
    passwordRef.current.select();
    navigator.clipboard.writeText(password);
    setCopy(false)
    setTimeout(()=>{
        setCopy(true);
    },2000);
    

  }
  const keyPressed=(e)=>{
    if(e.key==='Enter'){
        generatePassword();
    }
  }
  return(
    <div className="password-generator">
        <h2>Password Generator</h2>
        <div className="output">
            <input 
            type="text"
            readOnly
            value={password}
            ref={passwordRef}
            // onKeyDown={keyPressed}

            placeholder="Your password will appear here"
             />
             <button onClick={copyPassword}>{copy?"Copy":"Copied"}</button>
             

        </div>
        {available&& <p style={{color:"red"}}>Generate password first</p>}
        
        {password && (
        <p>
            Strength:{" "}
            <span
            style={{
                color:
                strength === "Strong"
                    ? "green"
                    : strength === "Medium"
                    ? "orange"
                    : "red",
                fontWeight: "bold"
            }}
            >
            {strength}
            </span>
        </p>
        )}

        <div className="controls">
            <label >
                Length:{length}
                <input 
                type="range"
                min="8"
                max="32"
                value={length}
                onChange={(e)=>setLength(Number(e.target.value))}
                 />
            </label>
            <label>
                <input type="checkbox"
                checked={includeUpper}
                onChange={()=>setIncludeUppercase(p=>!p)}
                 />Uppercase(A-Z)
            </label>
            <label>
                <input type="checkbox"
                checked={includeLower}
                onChange={()=>setIncludeLowercase(p=>!p)}
                />Lowercase(a-z)
            </label>
            <label>
                <input type="checkbox"
                checked={includeNumbers}
                onChange={()=>setIncludeNumbers(p=>!p)}
                />Numbers(0-9)
            </label>
            <label>
                <input type="checkbox"
                checked={includeSymbols}
                onChange={()=>setIncludeSymbols(p=>!p)}
                />Symbols(!@#$%)
            </label>
            {error&& <p style={{color:"red"}}>Please select at least one type of character</p>}
            <button onClick={generatePassword} onKeyDown={keyPressed}>Generate Password</button>
        </div>
    </div>
  );
};
export default PasswordGenerator;