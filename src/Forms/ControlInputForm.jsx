import React, { useState } from 'react'

const ControlInputForm = () => {
    var [name, setName] = useState();
    var [email, setEmail] = useState();
    var [age, setAge] = useState();

    var changeName = (e) => {
        setName(e.target.value);
    }
    var changeEmail = (e) => {
        setEmail(e.target.value);
    }
    var changeAge = (e) => {
        setAge(e.target.value);
    }
    var handleSubmit = (e) => {
        e.preventDefault();
        var user = { name, email, age }
        console.log(user);
        alert("subitted successfully")
    }

    return (
        <div>
            <h4>registeration form</h4>
            <form onSubmit={handleSubmit}>
                <label>Username</label>
                <input type="text" name='uname' onChange={changeName} />
                <br />
                <label>userEmail</label>
                <input type="email" name='uemail' onChange={changeEmail} />
                <br />
                <label>age</label>
                <input type="number" name='uage' onChange={changeAge} />
                <br />
                <button>submit</button>

            </form>
        </div>
    )
}


export default ControlInputForm
