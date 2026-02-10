const API = import.meta.env.VITE_API_URL;

export const login = (data)=>
 fetch(API+"/api/auth/login",{method:"POST",headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>r.json());

export const signup = (data)=>
 fetch(API+"/api/auth/signup",{method:"POST",headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>r.json());

export const analyze = (prompt,token)=>
 fetch(API+"/api/analyze",{method:"POST",headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({prompt})}).then(r=>r.json());