export default function Feedback() {
  return (
    <section>
      <h2>Feedback</h2>
      <form>
        <label htmlFor="comentario">Deixe seu comentário:</label><br />
        <textarea id="comentario" rows="4" cols="50" placeholder="Escreva aqui..."></textarea><br />
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
