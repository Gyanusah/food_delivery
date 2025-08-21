import React,{useState} from 'react'
import { Link,useNavigate} from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
         
          email: "",
          password: ""
          
      });
  let navigate = useNavigate();
      const handleSubmit = async (e) => {
          e.preventDefault();
  
          // Frontend validation
          if (!formData.email.includes("@")) {
              alert("Please enter a valid email address");
              return;
          }
          if (formData.password.length < 4) {
              alert("Password must be at least 4 characters long");
              return;
          }
  
          try {
              const response = await fetch("http://localhost:5000/api/LoginUser", {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                      
                      email: formData.email.trim(),
                      password: formData.password.trim()
                     
                  }),
              });
  
              const data = await response.json();
              console.log("Response:", data);
  
            if (response.ok && data.authToken) {
              console.log("Saving email to localStorage:", formData.email);
              localStorage.setItem("userEmail", formData.email.trim());
              localStorage.setItem("authToken", data.authToken);
              console.log("LocalStorage now has:", localStorage.getItem("userEmail"));
              navigate("/Home");
            }
              
              else {
                // ❌ login failed (wrong password / email not found)
                alert(data.error || "Invalid email or password");
              }
            
           

          } catch (error) {
              console.error("Error creating user:", error);
              alert("Something went wrong.");
          }
      };
  
      const onChange = (e) => {
          setFormData({ ...formData, [e.target.name]: e.target.value });
      };
  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
    
        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email" className="form-control" name="email" value={formData.email} onChange={onChange} required />
          <div className="form-text"> We'll never share your email with anyone else. </div>
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" name="password" value={formData.password} onChange={onChange} required />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
        <Link to="/Signup" className="m-3 btn btn-danger ms-2">create Account</Link>
        <button type="reset" className="btn btn-secondary ms-2" onClick={() => setFormData({ email: "", password: "" })}>Reset</button>

      </form>
    </div>
  );
}

