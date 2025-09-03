export default function ForcasQualidades() {
  const qualidades = ['Criatividade', 'Empatia', 'Resiliência', 'Comunicação'];
  return (
    <section>
      <h2>Forças e Qualidades</h2>
      <ul>
        {qualidades.map((q, i) => <li key={i}>✅ {q}</li>)}
      </ul>
    </section>
  );
}
