// import Image from "next/image";

// export default function Home() {
//   return (
//     <h1>Welcome to Next.js!</h1>
//   );
// }

import React from 'react';
import Biografia from './components/biografia';
import Tempo from './components/tempo';
import Feedback from './components/feedback';
import Interesses from './components/inspiracoes';
import AreasMelhoria from './components/melhoria';
import SonhosObjetivos from './components/sonhos';
import ValoresPessoais from './components/paixao';
import TestesReflexoes from './components/reflexoes';
import ForcasQualidades from './components/qualidade';
import EspacoMultimidia from './components/multimidia';
import './globals.css';


function App() {
  return (
    <div className="App">
      <Biografia/>
      <Tempo/>
      <ForcasQualidades/>
      <AreasMelhoria/>
      <Interesses/>
      <ValoresPessoais/>
      <SonhosObjetivos/>
      <EspacoMultimidia/>
      <TestesReflexoes/>
      <Feedback/>
    </div>
  );
}

export default App;