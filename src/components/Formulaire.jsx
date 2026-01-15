import React, { useState } from "react";
import { useForm } from "react-hook-form";

const local_email = "branly@gmail.com-";
const local_password = "1z2a3r4e5y6t";

const Formulaire = () => {
  const [user, setUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const { email, password } = data;

    if (email === local_email && password === local_password) {
      setUser({ email });
      setErrorMsg("");
    } else {
      setErrorMsg("Email ou mot de passe incorrect");
    }
  };
  const logout = () => setUser(null);

  return (
    <div className="container">
      {!user ? (
        <div className="login-form">
          <h2>Connexion</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email obligatoire" })}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
            <br />
            <input
              type="password"
              placeholder="Mot de passe"
              {...register("password", { required: "Mot de passe requis" })}
            />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}

            {errorMsg && <p className="error">{errorMsg}</p>}
            <br />
            <button type="submit">Se connecter</button>
          </form>
        </div>
      ) : (
        <div
          className="dashboard"
          style={{ background: "#16c607", borderRadius: 12 }}
        >
          <h2>Bienvenue {user.email}</h2>
          <button onClick={logout}>Se déconnecter</button>
        </div>
      )}
    </div>
  );
};

export default Formulaire;