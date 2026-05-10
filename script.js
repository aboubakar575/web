body {
  margin:0;
  font-family: Arial;
  background: linear-gradient(135deg,#0f172a,#1e293b);
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* START SCREEN */
#startScreen {
  text-align: center;
}

#startScreen button {
  padding: 15px 25px;
  border: none;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}
#startScreen button:hover { transform: scale(1.05); }

/* APP */
.container { width:90%; max-width:600px; text-align:center; display:none; }

button {
  padding: 10px 15px;
  margin: 5px;
  border:none;
  border-radius:10px;
  background:#3b82f6;
  color:white;
  cursor:pointer;
  transition:0.2s;
}
button:hover{transform:scale(1.05);}

.card {
  background: rgba(255,255,255,0.08);
  padding:15px;
  margin:10px 0;
  border-radius:12px;
  transition:0.3s;
}
.card:hover{transform:translateY(-3px);}

input {
  width:100%;
  padding:10px;
  margin:10px 0;
  border-radius:10px;
  border:none;
}

/* LOADER */
#loader {
  position: fixed;
  inset:0;
  background:#0f172a;
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:9999;
}
.bar {
  width:200px;
  height:6px;
  background:#1e293b;
  margin-top:10px;
  overflow:hidden;
  border-radius:10px;
  position:relative;
}
.bar::after {
  content:"";
  position:absolute;
  width:40%;
  height:100%;
  background:#3b82f6;
  animation: load 1.2s infinite;
}
@keyframes load {0%{left:-40%;}100%{left:100%;}}