import { React } from 'react'
import { useState } from 'react'

import "../../styles/login.css";
import group_icon from '../../assets/login/Group.svg'; 
import lock_icon from '../../assets/login/lock.svg';
import user_icon from '../../assets/login/user.svg';


 
  const Login = () =>{

  return (

<div className="formParent">
            <div className="form">
                    <div className="email">
                    <div className="rectangle" />
                    <div className="formParentEmail">Email</div>
                    <img className="userIcon" alt="Icône utilisateur" src={user_icon} />
                </div>

              
                <div className="password">
                    <div className="rectangle" />
                    <div className="motDePasse">Mot de passe</div>
                    <img className="lockIcon" alt="Icône cadenas" src={lock_icon} />
                </div>

                <div className="loginBtn">
                    <div className="rectangle2" />
                    <div className="connecter">CONNECTER</div>
                </div>

                <div className="formParentMotDePasse">Mot de passe oublié ?</div>

                <div className="group">
                    <img className="vectorIcon" alt="group_icon" src={group_icon} />
                    
                </div>
            </div>
        </div>
      
    
  )
}

export default Login