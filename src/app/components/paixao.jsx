export default function Interesses() {
  const interesses = ['Tecnologia', 'Música', 'Cinema', 'Filosofia', 'Jogos', 'Design'];
  return (
    <section>
      <h2>Mapa de Interesses</h2>
      <ul>
        {interesses.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </section>
  );
}