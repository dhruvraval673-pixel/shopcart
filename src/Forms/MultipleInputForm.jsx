import { useState } from "react";

const MultipleInputForm = () => {
  const [user, setUser] = useState({
    fname: "",
    lname: "",
    uname: "",
    uemail: "",
    upassword: "",
    cpassword: "",
    uage: "",
    gender: "",
    mobile: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const setData = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    let newErrors = {};

    if (!user.fname.trim()) newErrors.fname = "First name is required";

    if (!user.lname.trim()) newErrors.lname = "Last name is required";

    if (!user.uname.trim()) newErrors.uname = "Username is required";

    if (!user.uemail.trim()) newErrors.uemail = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(user.uemail))
      newErrors.uemail = "Invalid Email";

    if (!user.upassword) newErrors.upassword = "Password is required";
    else if (user.upassword.length < 6)
      newErrors.upassword = "Minimum 6 characters";

    if (user.cpassword !== user.upassword)
      newErrors.cpassword = "Passwords do not match";

    if (user.uage === "") newErrors.uage = "Age is required";
    else if (user.uage <= 6 || user.uage >= 18)
      newErrors.uage = "Age must be between 7 and 17";

    if (!user.gender) newErrors.gender = "Select gender";

    if (!/^[0-9]{10}$/.test(user.mobile))
      newErrors.mobile = "Enter a valid 10-digit mobile number";

    if (!user.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Registration Successful");
      console.log(user);

      setUser({
        fname: "",
        lname: "",
        uname: "",
        uemail: "",
        upassword: "",
        cpassword: "",
        uage: "",
        gender: "",
        mobile: "",
        city: "",
      });

      setErrors({});
    }
  };

  return (
    <div className="container">
      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Student Registration Form</h2>

        <div className="row">
          <div className="input-group">
            <label>First Name</label>
            <input
              type="text"
              name="fname"
              value={user.fname}
              onChange={setData}
            />
            <small>{errors.fname}</small>
          </div>

          <div className="input-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lname"
              value={user.lname}
              onChange={setData}
            />
            <small>{errors.lname}</small>
          </div>
        </div>

        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            name="uname"
            value={user.uname}
            onChange={setData}
          />
          <small>{errors.uname}</small>
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="uemail"
            value={user.uemail}
            onChange={setData}
          />
          <small>{errors.uemail}</small>
        </div>

        <div className="row">
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="upassword"
              value={user.upassword}
              onChange={setData}
            />
            <small>{errors.upassword}</small>
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="cpassword"
              value={user.cpassword}
              onChange={setData}
            />
            <small>{errors.cpassword}</small>
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              name="uage"
              value={user.uage}
              onChange={setData}
            />
            <small>{errors.uage}</small>
          </div>

          <div className="input-group">
            <label>Gender</label>
            <select name="gender" value={user.gender} onChange={setData}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <small>{errors.gender}</small>
          </div>
        </div>

        <div className="input-group">
          <label>Mobile Number</label>
          <input
            type="text"
            name="mobile"
            value={user.mobile}
            onChange={setData}
          />
          <small>{errors.mobile}</small>
        </div>

        <div className="input-group">
          <label>City</label>
          <input type="text" name="city" value={user.city} onChange={setData} />
          <small>{errors.city}</small>
        </div>

        <button type="submit" className="btnre">Register</button>
      </form>
    </div>
  );
};

export default MultipleInputForm;