import React from 'react';
import Profile from '../components/anaJulia.png';
import Image from 'next/image';

export default function Biografia() {
  return (
    <section>
      <h2>Apresentação Pessoal</h2>
      <Image src={Profile} alt="Foto de Ana Julia" width={200} height={200} />
      <p><strong>Nome:</strong> Ana Julia</p>
      <p>Sou uma estudante apaixonado por tecnologia, criatividade e desenvolvimento pessoal.</p>
      <p><strong>Quem sou eu?</strong> Uma curiosa nata que busca aprender com cada experiência. Acredito no poder da empatia, da colaboração e da inovação.</p>
      <a href="https://www.linkedin.com/in/ana-júlia-paiva-4a9152332" target="_blank">LinkedIn</a>
    </section>
  );
}
