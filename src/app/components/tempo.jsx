import React from 'react';
import './LinhaDoTempo.css';

export default function Tempo() {
  const eventos = [
    { ano: '2010', descricao: 'Início na escola' },
    { ano: '2016', descricao: 'Primeira competição de robótica' },
    { ano: '2020', descricao: 'Descoberta da paixão por programação' },
    { ano: '2022', descricao: 'Entrada na faculdade' },
    { ano: '2025', descricao: 'Projeto de soft skills em React 💻' },
  ];

  return (
    <section className="linha-do-tempo">
      <h2>Linha do Tempo</h2>
      <div className="timeline-container">
        {eventos.map((evento, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>{evento.ano}</h3>
              <p>{evento.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
