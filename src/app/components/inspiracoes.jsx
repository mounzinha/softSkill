
export default function ValoresPessoais() {
  const valores = ['Deus','Respeito', 'Família', 'Inovação', 'Autenticidade', 'Crescimento'];
  return (
    <section>
      <h2>Valores Pessoais</h2>
      <ul>
        {valores.map((v, i) => <li key={i}>🌟 {v}</li>)}
      </ul>
    </section>
  );
}
