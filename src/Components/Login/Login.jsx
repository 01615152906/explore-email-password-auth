import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { auth } from '../../firebase-init-';
import { Link } from 'react-router';

const Login = () => {

    const emailRef = useRef();
    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('')

    const handleLogin = e =>{
    e.preventDefault();
const email = e.target.email.value;
const password = e.target.password.value;
console.log(email, password);

// rest
setErrorMessage('');
setSuccess(false);


// Login user 
signInWithEmailAndPassword(auth, email, password)
.then(result =>{
    console.log(result.user);
    // setSuccess(true);
    if(!result.user.emailVerified){
        alert('Please verify your email address')
    }
else{
    setSuccess(true);
}

})
.catch(error =>{
    console.log(error);
    setErrorMessage(error.message)
})

}


const handleForgetPassword = () =>{
console.log(emailRef.current.value);
const email = emailRef.current.value;
setErrorMessage('');
// send password email
sendPasswordResetEmail(auth, email)
.then(() =>{
    alert('A password reset email is sent. please check your email.')
})
.catch(error => {
    setErrorMessage(error.message);
})
}
    return (


    <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
           <h1 className="text-5xl font-bold">Login now!</h1>
        <form onSubmit={handleLogin} className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />

          <div onClick={handleForgetPassword}>
            <a className="link link-hover">Forgot password?</a>
            
            </div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>

<p>New to this website? Please <Link className='text-blue-500 underline ml-2' to='/signUp'>SignUp</Link></p>
        {
            errorMessage && <p className='text-red-600'>{errorMessage}</p>
        }

        {
            success && <p className='text-green-500'>User logged in successfully</p>
        }
      </div>
    </div>

    );
};

export default Login;